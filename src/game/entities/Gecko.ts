import Phaser from 'phaser';
import { PHYSICS_CONFIG, GAME_WIDTH } from '../config/gameConfig';
import { Platform } from './Platform';
import { sounds } from '../utils/soundManager';

export class Gecko extends Phaser.Physics.Arcade.Sprite {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyA!: Phaser.Input.Keyboard.Key;
  private keyD!: Phaser.Input.Keyboard.Key;
  private keySpace!: Phaser.Input.Keyboard.Key;
  private keyW!: Phaser.Input.Keyboard.Key;

  public isAlive: boolean = true;
  private wasOnGround: boolean = false;
  private airTime: number = 0;
  private maxFallVelocity: number = 0;
  private coyoteTimer: number = 0;
  private jumpBufferTimer: number = 0;
  public currentPlatform: Platform | null = null;

  // Animation & blinking state
  private blinkTimer: number = 2000 + Math.random() * 2000;
  private isBlinking: boolean = false;
  private climbAnimTimer: number = 0;

  public characterId: string = 'classic';

  constructor(scene: Phaser.Scene, x: number, y: number, characterId: string = 'classic') {
    super(scene, x, y, `gecko-${characterId}-idle`);
    this.characterId = characterId;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Setup physics body with tight precision bounds
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(22, 36);
    body.setOffset(12, 12);
    body.setGravityY(PHYSICS_CONFIG.GRAVITY_Y);
    body.setMaxVelocity(PHYSICS_CONFIG.MOVE_SPEED * 1.5, PHYSICS_CONFIG.MAX_FALL_SPEED);
    body.setDragX(PHYSICS_CONFIG.DRAG_X);

    // Setup input keys
    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys();
      this.keyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keySpace = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }
  }

  public update(time: number, delta: number): void {
    if (!this.isAlive) return;

    const body = this.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down || body.touching.down;

    // Reset currentPlatform if no longer touching ground
    if (!onGround) {
      this.currentPlatform = null;
    }

    // Coyote time
    if (onGround) {
      this.coyoteTimer = PHYSICS_CONFIG.COYOTE_TIME;
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer -= delta;
    }

    // Track airborne duration & downward speed to distinguish real landings from platform rest jitter
    if (!onGround) {
      this.airTime += delta;
      if (body.velocity.y > this.maxFallVelocity) {
        this.maxFallVelocity = body.velocity.y;
      }
    }

    // Landing detection
    if (!this.wasOnGround && onGround) {
      if (this.airTime >= 60 && this.maxFallVelocity >= 90) {
        this.onLand();
      }
      this.airTime = 0;
      this.maxFallVelocity = 0;
    } else if (onGround) {
      this.airTime = 0;
      this.maxFallVelocity = 0;
    }
    this.wasOnGround = onGround;

    // Jump buffer window
    const jumpJustPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.keyW) ||
      Phaser.Input.Keyboard.JustDown(this.keySpace);

    if (jumpJustPressed) {
      this.jumpBufferTimer = PHYSICS_CONFIG.JUMP_BUFFER;
    } else if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer -= delta;
    }

    // Process Jump
    if (this.jumpBufferTimer > 0 && (onGround || this.coyoteTimer > 0)) {
      this.jump();
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
    }

    // Variable jump height
    const jumpHeld = this.cursors.up.isDown || this.keyW.isDown || this.keySpace.isDown;
    if (!jumpHeld && body.velocity.y < -160) {
      body.setVelocityY(body.velocity.y * 0.88);
    }

    // Horizontal Movement
    const leftPressed = this.cursors.left.isDown || this.keyA.isDown;
    const rightPressed = this.cursors.right.isDown || this.keyD.isDown;

    if (leftPressed && !rightPressed) {
      body.setAccelerationX(-PHYSICS_CONFIG.ACCELERATION);
      this.setFlipX(true);
      this.setRotation(-0.06);
    } else if (rightPressed && !leftPressed) {
      body.setAccelerationX(PHYSICS_CONFIG.ACCELERATION);
      this.setFlipX(false);
      this.setRotation(0.06);
    } else {
      body.setAccelerationX(0);
      this.setRotation(0);
    }

    // Moving platform velocity inheritance
    if (
      onGround &&
      this.currentPlatform &&
      this.currentPlatform.platformType === 'moving' &&
      !leftPressed &&
      !rightPressed
    ) {
      const platBody = this.currentPlatform.body as Phaser.Physics.Arcade.Body;
      if (platBody) {
        body.setVelocityX(platBody.velocity.x);
      }
    }

    // Clamp horizontal position to walls
    const halfWidth = 14;
    if (this.x < halfWidth) {
      this.x = halfWidth;
      body.setVelocityX(0);
    } else if (this.x > GAME_WIDTH - halfWidth) {
      this.x = GAME_WIDTH - halfWidth;
      body.setVelocityX(0);
    }

    // Milestone 7: Dynamic Sprite Animation State Update
    this.updateCharacterVisuals(delta, onGround, body.velocity.y, leftPressed || rightPressed);

    // Smooth squash & stretch recovery
    this.scaleX = Phaser.Math.Linear(this.scaleX, 1.0, 0.16);
    this.scaleY = Phaser.Math.Linear(this.scaleY, 1.0, 0.16);
  }

  /**
   * Selects the correct expressive cartoon gecko frame based on movement
   */
  private updateCharacterVisuals(
    delta: number,
    onGround: boolean,
    velocityY: number,
    isMovingHorizontally: boolean
  ): void {
    const id = this.characterId;

    if (!onGround) {
      // In air
      if (velocityY < -50) {
        this.setTexture(`gecko-${id}-jump`);
      } else {
        this.setTexture(`gecko-${id}-fall`);
      }
      this.isBlinking = false;
      return;
    }

    // On ground
    if (isMovingHorizontally) {
      // Alternating climbing frame
      this.climbAnimTimer += delta;
      if (Math.floor(this.climbAnimTimer / 120) % 2 === 0) {
        this.setTexture(`gecko-${id}-climb`);
      } else {
        this.setTexture(`gecko-${id}-idle`);
      }
      this.isBlinking = false;
      return;
    }

    // Idle blinking
    this.blinkTimer -= delta;
    if (this.blinkTimer <= 0) {
      if (!this.isBlinking) {
        this.isBlinking = true;
        this.setTexture(`gecko-${id}-blink`);
        this.blinkTimer = 160; // 160ms blink duration
      } else {
        this.isBlinking = false;
        this.setTexture(`gecko-${id}-idle`);
        this.blinkTimer = 2200 + Math.random() * 2500;
      }
    }
  }

  public jump(): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocityY(PHYSICS_CONFIG.JUMP_VELOCITY);

    // Stretch vertically for snappy jump feel
    this.scaleX = 0.82;
    this.scaleY = 1.25;

    this.spawnDust();
    sounds.playJump();
  }

  public onLandedPlatform(platform: Platform): void {
    this.currentPlatform = platform;
    platform.onPlayerLand();
  }

  private onLand(): void {
    // Squash on landing impact
    this.scaleX = 1.25;
    this.scaleY = 0.78;

    this.spawnDust();
    sounds.playLand();
  }

  private spawnDust(): void {
    const particles = this.scene.add.particles(this.x, this.y + 18, 'dust', {
      speed: { min: 20, max: 60 },
      angle: { min: 220, max: 320 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 0.7, end: 0 },
      lifespan: 250,
      quantity: 3,
    });

    this.scene.time.delayedCall(300, () => {
      particles.destroy();
    });
  }

  public die(): void {
    if (!this.isAlive) return;
    this.isAlive = false;

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(0, 0);
    body.setAcceleration(0, 0);
    body.checkCollision.none = true;

    this.setTexture(`gecko-${this.characterId}-fall`);

    // Death spin animation
    this.scene.tweens.add({
      targets: this,
      angle: 360,
      alpha: 0.2,
      duration: 600,
      ease: 'Power2',
    });
  }
}
