import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { GAME_WIDTH, GAME_HEIGHT } from '../../config/gameConfig';

/**
 * Periodic volcanic thermal updrafts in Magma Cavern.
 * Gives the gecko gentle upward lift while airborne, accompanied by rising embers.
 */
export class ThermalUpdraftMechanic implements WorldMechanic {
  public readonly id = 'magma-thermal-updraft';

  private timer: number = 0;
  private duration: number = 0;
  private isActive: boolean = false;
  private nextDelay: number = 6000;
  private emberEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  public initialise(context: WorldContext): void {
    this.reset(context);

    const key = context.scene.textures.exists('sparkle') ? 'sparkle' : 'dust';
    if (context.scene.textures.exists(key)) {
      this.emberEmitter = context.scene.add.particles(0, 0, key, {
        x: { min: 0, max: GAME_WIDTH },
        y: { min: GAME_HEIGHT - 40, max: GAME_HEIGHT },
        lifespan: 1400,
        speedX: { min: -20, max: 20 },
        speedY: { min: -190, max: -110 },
        scale: { start: 0.7, end: 0 },
        alpha: { start: 0.85, end: 0 },
        tint: 0xf97316,
        frequency: 55,
        blendMode: 'ADD',
        emitting: false,
      });
      this.emberEmitter.setScrollFactor(0);
      this.emberEmitter.setDepth(-4);
    }
  }

  public update(_time: number, delta: number, context: WorldContext): void {
    if (!context.player.isAlive) return;

    if (!this.isActive) {
      this.timer += delta;
      if (this.timer >= this.nextDelay) {
        this.startUpdraft();
      }
      return;
    }

    this.duration -= delta;
    if (this.duration <= 0) {
      this.stopUpdraft();
      return;
    }

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body && !body.blocked.down && !body.touching.down) {
      body.velocity.y -= 150 * (delta / 1000);
    }
  }

  public reset(_context: WorldContext): void {
    this.timer = 0;
    this.duration = 0;
    this.isActive = false;
    this.nextDelay = 5500 + Math.random() * 2500;
    if (this.emberEmitter) {
      this.emberEmitter.stop();
    }
  }

  public dispose(): void {
    if (this.emberEmitter) {
      this.emberEmitter.destroy();
      this.emberEmitter = null;
    }
    this.isActive = false;
  }

  private startUpdraft(): void {
    this.isActive = true;
    this.timer = 0;
    this.duration = 1600 + Math.random() * 800;
    if (this.emberEmitter) {
      this.emberEmitter.start();
    }
  }

  private stopUpdraft(): void {
    this.isActive = false;
    this.timer = 0;
    this.nextDelay = 6000 + Math.random() * 3000;
    if (this.emberEmitter) {
      this.emberEmitter.stop();
    }
  }
}
