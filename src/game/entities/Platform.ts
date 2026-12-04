import Phaser from 'phaser';
import { PLATFORM_CONFIG, GAME_WIDTH } from '../config/gameConfig';
import { sounds } from '../utils/soundManager';

export type PlatformType = 'basic' | 'small' | 'moving' | 'crumbly';

export class Platform extends Phaser.Physics.Arcade.Sprite {
  public platformType: PlatformType;
  private moveSpeed: number = 0;
  private moveDirection: number = 1;
  private minX: number = 0;
  private maxX: number = 0;
  private isCrumblyTriggered: boolean = false;
  private originalY: number = 0;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    type: PlatformType = 'basic',
    worldId: string = 'jungle'
  ) {
    let texture = `platform-${worldId}-basic`;
    if (type === 'small') texture = `platform-${worldId}-small`;
    else if (type === 'moving') texture = 'platform-moving';
    else if (type === 'crumbly') texture = `platform-${worldId}-crumble`;

    // Fallback if specific world texture does not exist
    if (!scene.textures.exists(texture)) {
      if (type === 'small') texture = 'platform-small';
      else if (type === 'moving') texture = 'platform-moving';
      else if (type === 'crumbly') texture = 'platform-crumble';
      else texture = 'platform-basic';
    }

    super(scene, x, y, texture);
    this.platformType = type;
    this.originalY = y;

    scene.add.existing(this);
    scene.physics.add.existing(this, false); // Dynamic arcade body for moving & tweens

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setImmovable(true);
    body.setAllowGravity(false);

    // One-way collision: only top side solid
    body.checkCollision.down = false;
    body.checkCollision.left = false;
    body.checkCollision.right = false;
    body.checkCollision.up = true;

    // Hitbox sizing based on platform type
    if (type === 'small') {
      body.setSize(PLATFORM_CONFIG.SMALL_WIDTH, PLATFORM_CONFIG.HEIGHT);
    } else {
      body.setSize(PLATFORM_CONFIG.BASIC_WIDTH, PLATFORM_CONFIG.HEIGHT);
    }

    // Configure moving platform specifics
    if (type === 'moving') {
      const halfWidth = this.width / 2;
      this.minX = halfWidth + 12;
      this.maxX = GAME_WIDTH - halfWidth - 12;

      this.moveSpeed = Phaser.Math.Between(
        PLATFORM_CONFIG.MOVING_SPEED_MIN,
        PLATFORM_CONFIG.MOVING_SPEED_MAX
      );
      this.moveDirection = Math.random() < 0.5 ? 1 : -1;
      body.setVelocityX(this.moveSpeed * this.moveDirection);
    }
  }

  public update(time: number, delta: number): void {
    if (this.platformType === 'moving') {
      const body = this.body as Phaser.Physics.Arcade.Body;
      if (!body) return;

      if (this.x <= this.minX && this.moveDirection < 0) {
        this.moveDirection = 1;
        body.setVelocityX(this.moveSpeed * this.moveDirection);
      } else if (this.x >= this.maxX && this.moveDirection > 0) {
        this.moveDirection = -1;
        body.setVelocityX(this.moveSpeed * this.moveDirection);
      }
    }
  }

  /**
   * Called when player lands on this platform
   */
  public onPlayerLand(): void {
    if (this.platformType === 'crumbly' && !this.isCrumblyTriggered) {
      this.triggerCrumble();
    }
  }

  private triggerCrumble(): void {
    this.isCrumblyTriggered = true;
    sounds.playCrumble();

    // Visual wobble / crack shake effect
    this.scene.tweens.add({
      targets: this,
      x: this.x + 3,
      duration: 40,
      yoyo: true,
      repeat: 6,
      onComplete: () => {
        if (!this.scene || !this.active) return;

        // Disable collision immediately as collapse begins
        const body = this.body as Phaser.Physics.Arcade.Body | null;
        if (body) {
          body.checkCollision.up = false;
          body.enable = false;
        }

        // Drop crumbs/particles
        this.spawnCrumbleParticles();

        // Fade and collapse platform
        this.scene.tweens.add({
          targets: this,
          y: this.y + 15,
          alpha: 0,
          duration: PLATFORM_CONFIG.CRUMBLE_FADE_MS,
          ease: 'Cubic.easeIn',
          onComplete: () => {
            if (this.active) {
              this.destroy();
            }
          },
        });
      },
    });
  }

  private spawnCrumbleParticles(): void {
    const emitter = this.scene.add.particles(this.x, this.y + 6, 'crumb-debris', {
      speed: { min: 30, max: 80 },
      angle: { min: 40, max: 140 },
      gravityY: 600,
      lifespan: 400,
      quantity: 8,
      scale: { start: 1, end: 0.3 },
    });

    this.scene.time.delayedCall(450, () => {
      emitter.destroy();
    });
  }
}
