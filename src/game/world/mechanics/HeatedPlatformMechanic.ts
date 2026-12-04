import Phaser from 'phaser';
import { WorldContext, WorldMechanic } from '../types';
import { Platform } from '../../entities/Platform';
import { sounds } from '../../utils/soundManager';

/**
 * Heated platforms in Magma Cavern.
 * Standing on the same platform too long heats it up (visual tint warning)
 * and gently launches the gecko upward before it overheats.
 */
export class HeatedPlatformMechanic implements WorldMechanic {
  public readonly id = 'magma-heated-platforms';

  private activePlatform: Platform | null = null;
  private heatTimer: number = 0;
  private readonly warnMs = 1100;
  private readonly triggerMs = 2100;

  public initialise(_context: WorldContext): void {
    this.activePlatform = null;
    this.heatTimer = 0;
  }

  public update(_time: number, delta: number, context: WorldContext): void {
    if (!context.player.isAlive) return;

    const body = context.player.body as Phaser.Physics.Arcade.Body | null;
    const onGround = body ? body.blocked.down || body.touching.down : false;
    const plat = onGround ? context.player.currentPlatform : null;

    if (!plat || !plat.active) {
      this.clearActivePlatform();
      return;
    }

    if (plat !== this.activePlatform) {
      this.clearActivePlatform();
      this.activePlatform = plat;
      this.heatTimer = 0;
    }

    this.heatTimer += delta;

    if (this.heatTimer >= this.triggerMs && body) {
      // Launch gecko upward with a fair sizzle/hop
      body.setVelocityY(-340);
      sounds.playJump();
      this.clearActivePlatform();
    } else if (this.heatTimer >= this.warnMs + 500) {
      plat.setTint(0xef4444);
    } else if (this.heatTimer >= this.warnMs) {
      plat.setTint(0xf97316);
    }
  }

  public reset(_context: WorldContext): void {
    this.clearActivePlatform();
  }

  public dispose(): void {
    this.clearActivePlatform();
  }

  private clearActivePlatform(): void {
    if (this.activePlatform && this.activePlatform.active) {
      this.activePlatform.clearTint();
    }
    this.activePlatform = null;
    this.heatTimer = 0;
  }
}
