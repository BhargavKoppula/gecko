import Phaser from 'phaser';
import { Platform } from './Platform';
import { HAZARD_CONFIG } from '../config/gameConfig';

export class SpiderHazard extends Phaser.Physics.Arcade.Sprite {
  private hostPlatform: Platform;
  private moveSpeed: number;
  private moveDirection: number = 1;

  constructor(scene: Phaser.Scene, platform: Platform) {
    // Position spider resting on top of host platform
    const initialY = platform.y - 12;
    super(scene, platform.x, initialY, 'hazard-spider');

    this.hostPlatform = platform;
    this.moveSpeed = HAZARD_CONFIG.SPIDER_SPEED;

    scene.add.existing(this);
    scene.physics.add.existing(this, false);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.setImmovable(true);
    // Tight circular hitbox so player can cleanly jump over
    body.setCircle(7, 7, 4);

    // Initial direction
    this.moveDirection = Math.random() < 0.5 ? 1 : -1;
    this.setFlipX(this.moveDirection > 0);

    // Subtle leg skitter wobble tween
    scene.tweens.add({
      targets: this,
      scaleY: 0.9,
      duration: 120,
      yoyo: true,
      repeat: -1,
    });
  }

  public update(time: number, delta: number): void {
    // If the host platform is destroyed (e.g. scrolled off or crumbled), clean up spider
    if (!this.hostPlatform || !this.hostPlatform.active) {
      this.destroy();
      return;
    }

    // Follow platform vertical position (e.g. If platform is animated or moves)
    this.y = this.hostPlatform.y - 12;

    // Patrol horizontally across the surface of the platform
    const halfWidth = this.hostPlatform.width / 2 - 8;
    const minX = this.hostPlatform.x - halfWidth;
    const maxX = this.hostPlatform.x + halfWidth;

    const deltaX = (this.moveSpeed * (delta / 1000)) * this.moveDirection;
    this.x += deltaX;

    if (this.x <= minX && this.moveDirection < 0) {
      this.moveDirection = 1;
      this.setFlipX(true);
    } else if (this.x >= maxX && this.moveDirection > 0) {
      this.moveDirection = -1;
      this.setFlipX(false);
    }
  }
}
