import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { GAME_WIDTH, GAME_HEIGHT } from '../../config/gameConfig';

export interface WindGustOptions {
  id?: string;
  tint?: number;
  force?: number;
}

/**
 * Periodic horizontal wind/snow gusts.
 * Gently nudges the gecko while airborne without altering core Gecko.ts physics.
 */
export class WindGustMechanic implements WorldMechanic {
  public readonly id: string;
  private readonly tint: number;
  private readonly force: number;

  private gustTimer: number = 0;
  private gustDuration: number = 0;
  private gustDirection: 1 | -1 = 1;
  private isGustActive: boolean = false;
  private nextGustDelay: number = 5500;
  private windEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  constructor(options: WindGustOptions = {}) {
    this.id = options.id ?? 'canyon-wind-gust';
    this.tint = options.tint ?? 0xfdba74;
    this.force = options.force ?? 42;
  }

  public initialise(context: WorldContext): void {
    this.reset(context);

    if (context.scene.textures.exists('dust')) {
      this.windEmitter = context.scene.add.particles(0, 0, 'dust', {
        x: { min: 0, max: GAME_WIDTH },
        y: { min: 0, max: GAME_HEIGHT },
        lifespan: 700,
        speedX: { min: 140, max: 220 },
        speedY: { min: -10, max: 10 },
        scale: { start: 0.7, end: 0 },
        alpha: { start: 0.45, end: 0 },
        tint: this.tint,
        frequency: 65,
        emitting: false,
      });
      this.windEmitter.setScrollFactor(0);
      this.windEmitter.setDepth(-4);
    }
  }

  public update(_time: number, delta: number, context: WorldContext): void {
    if (!context.player.isAlive) return;

    if (!this.isGustActive) {
      this.gustTimer += delta;
      if (this.gustTimer >= this.nextGustDelay) {
        this.startGust();
      }
      return;
    }

    this.gustDuration -= delta;
    if (this.gustDuration <= 0) {
      this.stopGust();
      return;
    }

    // Apply gentle horizontal wind drift only while airborne
    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body && !body.blocked.down && !body.touching.down) {
      body.x += this.gustDirection * this.force * (delta / 1000);
    }
  }

  public reset(_context: WorldContext): void {
    this.gustTimer = 0;
    this.gustDuration = 0;
    this.isGustActive = false;
    this.nextGustDelay = 5000 + Math.random() * 2500;
    if (this.windEmitter) {
      this.windEmitter.stop();
    }
  }

  public dispose(): void {
    if (this.windEmitter) {
      this.windEmitter.destroy();
      this.windEmitter = null;
    }
    this.isGustActive = false;
  }

  private startGust(): void {
    this.isGustActive = true;
    this.gustTimer = 0;
    this.gustDuration = 1800 + Math.random() * 900;
    this.gustDirection = Math.random() < 0.5 ? 1 : -1;

    if (this.windEmitter) {
      this.windEmitter.setParticleSpeed(
        this.gustDirection * 180,
        0,
      );
      this.windEmitter.start();
    }
  }

  private stopGust(): void {
    this.isGustActive = false;
    this.gustTimer = 0;
    this.nextGustDelay = 5500 + Math.random() * 3000;
    if (this.windEmitter) {
      this.windEmitter.stop();
    }
  }
}
