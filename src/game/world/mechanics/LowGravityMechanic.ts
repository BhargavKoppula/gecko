import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { PHYSICS_CONFIG } from '../../config/gameConfig';

/**
 * Low-gravity atmosphere in Cosmic Frontier.
 * Reduces player gravity slightly while active and restores default gravity on reset/dispose.
 */
export class LowGravityMechanic implements WorldMechanic {
  public readonly id = 'cosmos-low-gravity';
  private playerBody: Phaser.Physics.Arcade.Body | null = null;

  public initialise(context: WorldContext): void {
    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    this.playerBody = body;
    if (body) {
      body.setGravityY(PHYSICS_CONFIG.GRAVITY_Y * 0.78);
    }
  }

  public update(_time: number, _delta: number, _context: WorldContext): void {
    // Gravity is applied continuously by Arcade Physics
  }

  public reset(context: WorldContext): void {
    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body) {
      body.setGravityY(PHYSICS_CONFIG.GRAVITY_Y * 0.78);
    }
  }

  public dispose(): void {
    if (this.playerBody) {
      this.playerBody.setGravityY(PHYSICS_CONFIG.GRAVITY_Y);
      this.playerBody = null;
    }
  }
}
