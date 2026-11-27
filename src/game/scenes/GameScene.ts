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
import { WorldManager } from '../world/WorldManager';
import { SpawnDirector } from '../world/SpawnDirector';

// ---------------------------------------------------------------------------
// GameScene
// ---------------------------------------------------------------------------
export class GameScene extends Phaser.Scene {
  private player!: Gecko;
  private platforms!: Phaser.Physics.Arcade.Group;
  private insects!: Phaser.Physics.Arcade.Group;
  private hazards!: Phaser.Physics.Arcade.Group;
  private platformGen!: PlatformGenerator;
  private spawnDirector!: SpawnDirector;
  private worldManager!: WorldManager;
  private scoreSystem!: ScoreSystem;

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
    this.spawnDirector = new SpawnDirector(this.platformGen);
    this.worldManager = new WorldManager();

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

    // ---- Destroy existing player if any ------------------------------------
    if (this.player) {
      this.player.destroy();
    }

    // ---- Create player with active character skin --------------------------
    this.player = new Gecko(this, GAME_WIDTH / 2, startGeckoY, this.selectedGeckoId);
    this.player.setDepth(5);

    // ---- Load active world & configure spawn director ----------------------
    const worldDef = this.worldManager.loadWorld(this.selectedWorldId, {
      scene: this,
      player: this.player,
      platforms: this.platforms,
      insects: this.insects,
      hazards: this.hazards,
      worldId: this.selectedWorldId,
    });
    this.spawnDirector.configure(startPlatformY, this.selectedWorldId, worldDef.spawnConfig);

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

      // Update world environment & mechanics
      this.worldManager.update(time, delta, this.cameras.main.scrollY);

      // Update procedural generation
      this.spawnDirector.update(this.cameraMinY);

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
