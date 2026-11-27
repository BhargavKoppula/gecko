import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { GAME_WIDTH, GAME_HEIGHT, PHYSICS_CONFIG } from '../../config/gameConfig';

/**
 * Periodic electric neon surges in Neon Rooftops.
 * Temporarily boosts horizontal max speed with subtle neon spark particles.
 */
export class NeonPulseMechanic implements WorldMechanic {
  public readonly id = 'rooftops-neon-pulse';

  private timer: number = 0;
  private duration: number = 0;
  private isActive: boolean = false;
  private nextDelay: number = 6500;
  private sparkEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  public initialise(context: WorldContext): void {
    this.reset(context);

    const key = context.scene.textures.exists('sparkle') ? 'sparkle' : 'dust';
    if (context.scene.textures.exists(key)) {
      this.sparkEmitter = context.scene.add.particles(0, 0, key, {
        x: { min: 0, max: GAME_WIDTH },
        y: { min: 0, max: GAME_HEIGHT },
        lifespan: 800,
        speedX: { min: -40, max: 40 },
        speedY: { min: 40, max: 110 },
        scale: { start: 0.65, end: 0 },
        alpha: { start: 0.75, end: 0 },
        tint: 0xc084fc,
        frequency: 60,
        blendMode: 'ADD',
        emitting: false,
      });
      this.sparkEmitter.setScrollFactor(0);
      this.sparkEmitter.setDepth(-4);
    }
  }

  public update(_time: number, delta: number, context: WorldContext): void {
    if (!context.player.isAlive) return;

    if (!this.isActive) {
      this.timer += delta;
      if (this.timer >= this.nextDelay) {
        this.startPulse(context);
      }
      return;
    }

    this.duration -= delta;
    if (this.duration <= 0) {
      this.stopPulse(context);
    }
  }

  public reset(context: WorldContext): void {
    this.timer = 0;
    this.duration = 0;
    this.isActive = false;
    this.nextDelay = 6000 + Math.random() * 2500;

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body) {
      body.setMaxVelocity(PHYSICS_CONFIG.MOVE_SPEED * 1.5, PHYSICS_CONFIG.MAX_FALL_SPEED);
    }
    if (this.sparkEmitter) {
      this.sparkEmitter.stop();
    }
  }

  public dispose(): void {
    if (this.sparkEmitter) {
      this.sparkEmitter.destroy();
      this.sparkEmitter = null;
    }
    this.isActive = false;
  }

  private startPulse(context: WorldContext): void {
    this.isActive = true;
    this.timer = 0;
    this.duration = 2000 + Math.random() * 800;

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body) {
      body.setMaxVelocity(PHYSICS_CONFIG.MOVE_SPEED * 1.85, PHYSICS_CONFIG.MAX_FALL_SPEED);
    }
    if (this.sparkEmitter) {
      this.sparkEmitter.start();
    }
  }

  private stopPulse(context: WorldContext): void {
    this.isActive = false;
    this.timer = 0;
    this.nextDelay = 6500 + Math.random() * 3000;

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body) {
      body.setMaxVelocity(PHYSICS_CONFIG.MOVE_SPEED * 1.5, PHYSICS_CONFIG.MAX_FALL_SPEED);
    }
    if (this.sparkEmitter) {
      this.sparkEmitter.stop();
    }
  }
}
