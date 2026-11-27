import { EventBus } from './EventBus';
import { COLLECTIBLE_CONFIG } from '../config/gameConfig';

export class ScoreSystem {
  private startY: number = 0;
  private maxHeightReached: number = 0;
  private heightScore: number = 0;
  private bonusScore: number = 0;

  // Combo tracking
  private comboCount: number = 0;
  private comboMultiplier: number = 1;
  private comboTimer: number = 0;

  private insectsCollectedCount: number = 0;
  private goldenInsectsCount: number = 0;
  private maxComboReached: number = 1;

  public reset(startY: number): void {
    this.startY = startY;
    this.maxHeightReached = 0;
    this.heightScore = 0;
    this.bonusScore = 0;
    this.comboCount = 0;
    this.comboMultiplier = 1;
    this.comboTimer = 0;
    this.insectsCollectedCount = 0;
    this.goldenInsectsCount = 0;
    this.maxComboReached = 1;
    this.notify();
  }

  public update(playerY: number, delta: number = 16): void {
    // 10 pixels = 1 meter
    const rawClimb = this.startY - playerY;
    const heightMeters = Math.max(0, Math.floor(rawClimb / 10));

    let changed = false;

    if (heightMeters > this.maxHeightReached) {
      this.maxHeightReached = heightMeters;
      this.heightScore = this.maxHeightReached * 10;
      changed = true;
    }

    // Update combo expiration timer
    if (this.comboCount > 0) {
      this.comboTimer -= delta;
      if (this.comboTimer <= 0) {
        this.resetCombo();
        changed = true;
      }
    }

    if (changed) {
      this.notify();
    }
  }

  /**
   * Called when an insect is captured
   */
  public addInsectScore(basePoints: number, isGolden: boolean = false): number {
    this.insectsCollectedCount++;
    if (isGolden) {
      this.goldenInsectsCount++;
    }

    this.comboCount++;
    // Multiplier scales from 1x up to MAX_COMBO_MULTIPLIER
    this.comboMultiplier = Math.min(
      COLLECTIBLE_CONFIG.MAX_COMBO_MULTIPLIER,
      1 + Math.floor((this.comboCount - 1) / 2) // grows every 2 catches: 1x -> 2x -> 3x...
    );
    if (this.comboMultiplier > this.maxComboReached) {
      this.maxComboReached = this.comboMultiplier;
    }

    const added = basePoints * this.comboMultiplier;
    this.bonusScore += added;
    this.comboTimer = COLLECTIBLE_CONFIG.COMBO_TIMEOUT_MS;

    this.notify();
    return added;
  }

  public getInsectsCollectedCount(): number {
    return this.insectsCollectedCount;
  }

  public getGoldenInsectsCount(): number {
    return this.goldenInsectsCount;
  }

  public getMaxComboReached(): number {
    return this.maxComboReached;
  }

  public resetCombo(): void {
    this.comboCount = 0;
    this.comboMultiplier = 1;
    this.comboTimer = 0;
  }

  public getScore(): number {
    return this.heightScore + this.bonusScore;
  }

  public getHeight(): number {
    return this.maxHeightReached;
  }

  public getComboMultiplier(): number {
    return this.comboMultiplier;
  }

  public getComboCount(): number {
    return this.comboCount;
  }

  private notify(): void {
    EventBus.emit('score-changed', {
      score: this.getScore(),
      height: this.maxHeightReached,
      combo: this.comboMultiplier,
      comboCount: this.comboCount,
    });
  }
}
