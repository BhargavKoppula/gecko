import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { PHYSICS_CONFIG } from '../../config/gameConfig';

/**
 * Reduced surface friction when standing on icy platforms in Glacial Spires.
 * Restores normal drag when airborne, reset, or disposed.
 */
export class SlipperyIceMechanic implements WorldMechanic {
  public readonly id = 'glacial-slippery-ice';
  private isSliding: boolean = false;

  public initialise(_context: WorldContext): void {
    this.isSliding = false;
  }

  public update(_time: number, _delta: number, context: WorldContext): void {
    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (!body) return;

    const onGround = body.blocked.down || body.touching.down;
    if (onGround && !this.isSliding) {
      body.setDragX(PHYSICS_CONFIG.DRAG_X * 0.25);
      this.isSliding = true;
    } else if (!onGround && this.isSliding) {
      body.setDragX(PHYSICS_CONFIG.DRAG_X);
      this.isSliding = false;
    }
  }

  public reset(context: WorldContext): void {
    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    if (body) {
      body.setDragX(PHYSICS_CONFIG.DRAG_X);
    }
    this.isSliding = false;
  }

  public dispose(): void {
    this.isSliding = false;
  }
}
