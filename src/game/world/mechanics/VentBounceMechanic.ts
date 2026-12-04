import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { PHYSICS_CONFIG } from '../../config/gameConfig';
import { sounds } from '../../utils/soundManager';

/**
 * Bouncing ventilation units in Neon Rooftops.
 * Landing on small platforms triggers a controlled upward vent boost.
 */
export class VentBounceMechanic implements WorldMechanic {
  public readonly id = 'rooftops-vent-bounce';
  private wasOnGround: boolean = false;

  public initialise(_context: WorldContext): void {
    this.wasOnGround = false;
  }

  public update(_time: number, _delta: number, context: WorldContext): void {
    if (!context.player.isAlive) return;

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (!body) return;

    const onGround = body.blocked.down || body.touching.down;
    const plat = context.player.currentPlatform;

    if (!this.wasOnGround && onGround && plat && plat.platformType === 'small') {
      body.setVelocityY(PHYSICS_CONFIG.JUMP_VELOCITY * 1.18);
      sounds.playJump();
    }

    this.wasOnGround = onGround;
  }

  public reset(_context: WorldContext): void {
    this.wasOnGround = false;
  }

  public dispose(): void {
    this.wasOnGround = false;
  }
}
