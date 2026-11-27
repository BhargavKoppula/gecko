import Phaser from 'phaser';
import { Gecko } from '../entities/Gecko';
import { Platform } from '../entities/Platform';
import { Insect } from '../entities/Insect';
import { SpiderHazard } from '../entities/SpiderHazard';
import { PlatformGenerator } from '../systems/PlatformGenerator';
import { ScoreSystem } from '../systems/ScoreSystem';
import { EventBus } from '../systems/EventBus';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig';
import { sounds } from '../utils/soundManager';
import { AssetGenerator } from '../utils/assetGenerator';

// ---------------------------------------------------------------------------
// ParallaxSystem — private helper (not exported)
// ---------------------------------------------------------------------------
class ParallaxSystem {
  private layers: Phaser.GameObjects.TileSprite[] = [];

  constructor(scene: Phaser.Scene, worldId: string) {
    const fallbackWorld = 'jungle';

    const layerDefs: { suffix: string; depth: number }[] = [
      { suffix: 'far',  depth: -10 },
      { suffix: 'mid',  depth: -9  },
      { suffix: 'near', depth: -8  },
    ];

    for (const def of layerDefs) {
      const preferredKey = `parallax-${worldId}-${def.suffix}`;
      const fallbackKey  = `parallax-${fallbackWorld}-${def.suffix}`;
      const key = scene.textures.exists(preferredKey) ? preferredKey : fallbackKey;

      // Only create the layer if the texture actually exists
      if (!scene.textures.exists(key)) continue;

      const tile = scene.add.tileSprite(
        GAME_WIDTH / 2,
        GAME_HEIGHT / 2,
        GAME_WIDTH,
        GAME_HEIGHT,
        key,
      );
      tile.setScrollFactor(0);
      tile.setDepth(def.depth);
      this.layers.push(tile);
    }
  }

  update(cameraScrollY: number): void {
    const speeds = [0.08, 0.25, 0.55];
    this.layers.forEach((layer, i) => {
      layer.tilePositionY = cameraScrollY * (speeds[i] ?? 0.08);
    });
  }

  destroy(): void {
    this.layers.forEach(l => l.destroy());
    this.layers = [];
  }
}

// ---------------------------------------------------------------------------
// GameScene
// ---------------------------------------------------------------------------
export class GameScene extends Phaser.Scene {
  private player!: Gecko;
  private platforms!: Phaser.Physics.Arcade.Group;
  private insects!: Phaser.Physics.Arcade.Group;
  private hazards!: Phaser.Physics.Arcade.Group;
  private platformGen!: PlatformGenerator;
  private scoreSystem!: ScoreSystem;

  // Parallax system (replaces single backgroundTile)
  private parallaxSystem: ParallaxSystem | null = null;

  // Ambient particles
  private ambientEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  private cameraMinY: number = 0;
  private isGameOver: boolean = false;
  private isPlaying: boolean = false;

  private runStartTime: number = 0;
  private selectedGeckoId: string = 'classic';
  private selectedWorldId: string = 'jungle';

  constructor() {
    super('GameScene');
  }

  public create(): void {
    this.scoreSystem = new ScoreSystem();

    // Generate parallax textures (no-op if already generated)
    AssetGenerator.generateParallaxTextures(this);

    // Platform dynamic arcade group
    this.platforms = this.physics.add.group({
      allowGravity: false,
      immovable: true,
      runChildUpdate: true,
    });

    // Insects collectible group
    this.insects = this.physics.add.group({
      allowGravity: false,
      immovable: true,
    });

    // Hazards group (spiders)
    this.hazards = this.physics.add.group({
      allowGravity: false,
      immovable: true,
      runChildUpdate: true, // Updates spider patrol positions
    });

    this.platformGen = new PlatformGenerator(
      this,
      this.platforms,
      this.insects,
      this.hazards
    );

    // Initial setup
    this.setupNewGame();

    // Listen to React UI events
    EventBus.off('start-game');
    EventBus.off('restart-game');

    EventBus.on('start-game', (data?: { geckoId?: string; worldId?: string }) => {
      if (data?.geckoId) this.selectedGeckoId = data.geckoId;
      if (data?.worldId) this.selectedWorldId = data.worldId;
      this.startGame();
    });

    EventBus.on('restart-game', (data?: { geckoId?: string; worldId?: string }) => {
      if (data?.geckoId) this.selectedGeckoId = data.geckoId;
      if (data?.worldId) this.selectedWorldId = data.worldId;
      this.setupNewGame();
      this.startGame();
    });

    EventBus.emit('scene-ready', this);
  }

  private setupNewGame(): void {
    this.isGameOver = false;
    this.isPlaying = false;

    // Camera initial position
    this.cameraMinY = 0;
    this.cameras.main.scrollY = 0;

    const startPlatformY = GAME_HEIGHT - 120;
    const startGeckoY = startPlatformY - 40;

    // ---- Parallax system (replaces single TileSprite background) -----------
    if (this.parallaxSystem) { this.parallaxSystem.destroy(); }
    this.parallaxSystem = new ParallaxSystem(this, this.selectedWorldId);

    // ---- Ambient particle emitter ------------------------------------------
    if (this.ambientEmitter) { this.ambientEmitter.destroy(); this.ambientEmitter = null; }

    const particleWorlds = ['jungle', 'cosmos', 'frozen_peaks'];
    if (particleWorlds.includes(this.selectedWorldId) && this.textures.exists('sparkle')) {
      const tint =
        this.selectedWorldId === 'cosmos'       ? 0xa5b4fc :
        this.selectedWorldId === 'frozen_peaks' ? 0xbae6fd :
                                                  0xF4C879;

      this.ambientEmitter = this.add.particles(0, 0, 'sparkle', {
        x:         { min: 20,              max: GAME_WIDTH - 20   },
        y:         { min: -200,            max: GAME_HEIGHT + 200 },
        speedX:    { min: -15,             max: 15                },
        speedY:    { min: -20,             max: -5                },
        scale:     { start: 0.4,          end: 0                 },
        alpha:     { start: 0.7,          end: 0                 },
        lifespan:  { min: 2000,           max: 4000              },
        frequency: 400,
        quantity:  1,
        tint,
        gravityY: -20,
      });

      if (this.ambientEmitter) {
        this.ambientEmitter.setScrollFactor(0);
        this.ambientEmitter.setDepth(-1);
      }
    }

    // ---- Reset platforms, collectibles, and hazards with active world theme -
    this.platformGen.init(startPlatformY, this.selectedWorldId);

    // ---- Destroy existing player if any ------------------------------------
    if (this.player) {
      this.player.destroy();
    }

    // ---- Create player with active character skin --------------------------
    this.player = new Gecko(this, GAME_WIDTH / 2, startGeckoY, this.selectedGeckoId);
    this.player.setDepth(5);

    // One-way collision with platforms
    this.physics.add.collider(
      this.player,
      this.platforms,
      (playerObj, platformObj) => {
        const p = playerObj as Gecko;
        const plat = platformObj as Platform;
        p.onLandedPlatform(plat);
      },
      (playerObj, platformObj) => {
        const p = playerObj as Gecko;
        const plat = platformObj as Platform;
        if (!p.body || !plat.body) return false;

        return p.body.velocity.y > 0 && p.body.bottom <= plat.y + 12;
      }
    );

    // Overlap trigger for collecting insects
    this.physics.add.overlap(
      this.player,
      this.insects,
      (playerObj, insectObj) => {
        const insect = insectObj as Insect;
        if (!insect.isCollected && this.player.isAlive) {
          const currentMultiplier = this.scoreSystem.getComboMultiplier();
          const isGolden = insect.insectType === 'golden';
          this.scoreSystem.addInsectScore(insect.basePoints, isGolden);
          insect.collect(currentMultiplier);

          this.cameras.main.shake(80, 0.004);
        }
      }
    );

    // Overlap trigger for Hazards (Spider collision)
    this.physics.add.overlap(
      this.player,
      this.hazards,
      () => {
        if (this.player.isAlive && !this.isGameOver) {
          this.triggerHazardDeath();
        }
      }
    );

    // Reset score
    this.scoreSystem.reset(startGeckoY);
  }

  private startGame(): void {
    this.isPlaying = true;
    this.isGameOver = false;
    this.runStartTime = Date.now();
    if (this.player && this.player.isAlive) {
      this.player.jump();
    }
  }

  public update(time: number, delta: number): void {
    if (!this.player) return;

    if (this.isPlaying && !this.isGameOver) {
      this.player.update(time, delta);
      this.scoreSystem.update(this.player.y, delta);

      // Smooth upward-only camera follow
      const targetCameraY = this.player.y - GAME_HEIGHT * 0.58;
      if (targetCameraY < this.cameraMinY) {
        this.cameraMinY = Phaser.Math.Linear(this.cameraMinY, targetCameraY, 0.25);
        this.cameras.main.scrollY = this.cameraMinY;
      }

      // Update parallax layers
      if (this.parallaxSystem) this.parallaxSystem.update(this.cameras.main.scrollY);

      // Update procedural generation
      this.platformGen.update(this.cameraMinY);

      // Check fall below camera (Fall death)
      const deathYThreshold = this.cameras.main.scrollY + GAME_HEIGHT + 35;
      if (this.player.y > deathYThreshold) {
        this.triggerFallGameOver();
      }
    }
  }

  private triggerHazardDeath(): void {
    if (this.isGameOver) return;
    this.isGameOver = true;
    this.isPlaying = false;

    sounds.playHazardHit();

    // Flash screen red and shake violently
    this.cameras.main.flash(260, 220, 38, 38);
    this.cameras.main.shake(300, 0.02);

    // Gecko death tumble
    this.player.die();

    const durationMs = Math.max(1000, Date.now() - this.runStartTime);

    EventBus.emit('game-over', {
      score: this.scoreSystem.getScore(),
      height: this.scoreSystem.getHeight(),
      reason: 'hazard',
      durationMs,
      insectsCollected: this.scoreSystem.getInsectsCollectedCount(),
      goldenInsectsCollected: this.scoreSystem.getGoldenInsectsCount(),
      highestCombo: this.scoreSystem.getMaxComboReached(),
      geckoId: this.selectedGeckoId,
      worldId: this.selectedWorldId,
    });
  }

  private triggerFallGameOver(): void {
    if (this.isGameOver) return;
    this.isGameOver = true;
    this.isPlaying = false;

    this.player.die();
    this.cameras.main.shake(220, 0.015);

    const durationMs = Math.max(1000, Date.now() - this.runStartTime);

    EventBus.emit('game-over', {
      score: this.scoreSystem.getScore(),
      height: this.scoreSystem.getHeight(),
      reason: 'fall',
      durationMs,
      insectsCollected: this.scoreSystem.getInsectsCollectedCount(),
      goldenInsectsCollected: this.scoreSystem.getGoldenInsectsCount(),
      highestCombo: this.scoreSystem.getMaxComboReached(),
      geckoId: this.selectedGeckoId,
      worldId: this.selectedWorldId,
    });
  }
}
