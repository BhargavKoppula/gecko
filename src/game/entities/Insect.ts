import Phaser from 'phaser';
import { COLLECTIBLE_CONFIG } from '../config/gameConfig';
import { sounds } from '../utils/soundManager';

export type InsectType = 'fly' | 'golden';

export class Insect extends Phaser.Physics.Arcade.Sprite {
  public insectType: InsectType;
  public basePoints: number;
  private floatTween!: Phaser.Tweens.Tween;
  public isCollected: boolean = false;

  constructor(scene: Phaser.Scene, x: number, y: number, type: InsectType = 'fly') {
    const texture = type === 'golden' ? 'insect-golden' : 'insect-fly';
    super(scene, x, y, texture);

    this.insectType = type;
    this.basePoints =
      type === 'golden'
        ? COLLECTIBLE_CONFIG.GOLDEN_BASE_POINTS
        : COLLECTIBLE_CONFIG.FLY_BASE_POINTS;

    scene.add.existing(this);
    scene.physics.add.existing(this, false);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.setImmovable(true);
    body.setCircle(12, 2, 2);

    // Natural insect floating / hovering motion
    this.floatTween = scene.tweens.add({
      targets: this,
      y: y - 8,
      x: x + (Math.random() < 0.5 ? 4 : -4),
      duration: 600 + Math.random() * 300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Subtle wing flutter pulsation
    scene.tweens.add({
      targets: this,
      scaleX: 1.1,
      duration: 100,
      yoyo: true,
      repeat: -1,
    });
  }

  public collect(multiplier: number = 1): number {
    if (this.isCollected) return 0;
    this.isCollected = true;

    if (this.floatTween) {
      this.floatTween.stop();
    }

    const earnedPoints = this.basePoints * multiplier;

    // Pop floating score text in game world
    this.spawnFloatingScore(earnedPoints, multiplier);

    // Sparkle burst particles
    this.spawnSparkles();

    // Sound effect
    sounds.playCatch(multiplier, this.insectType === 'golden');

    // Quick scale up, spin, and fade
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      y: this.y - 20,
      duration: 250,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.destroy();
      },
    });

    return earnedPoints;
  }

  private spawnFloatingScore(points: number, multiplier: number): void {
    const label = multiplier > 1 ? `+${points} (${multiplier}x)` : `+${points}`;
    const color = this.insectType === 'golden' ? '#fde047' : '#38bdf8';

    const text = this.scene.add.text(this.x, this.y - 12, label, {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: multiplier > 1 ? '16px' : '14px',
      fontStyle: 'bold',
      color: color,
      stroke: '#090d16',
      strokeThickness: 3,
    });
    text.setOrigin(0.5, 0.5);

    this.scene.tweens.add({
      targets: text,
      y: text.y - 35,
      alpha: 0,
      scaleX: 1.15,
      scaleY: 1.15,
      duration: 650,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        text.destroy();
      },
    });
  }

  private spawnSparkles(): void {
    const emitter = this.scene.add.particles(this.x, this.y, 'sparkle', {
      speed: { min: 40, max: 110 },
      angle: { min: 0, max: 360 },
      scale: { start: 1, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 350,
      quantity: this.insectType === 'golden' ? 12 : 6,
    });

    this.scene.time.delayedCall(400, () => {
      emitter.destroy();
    });
  }
}
