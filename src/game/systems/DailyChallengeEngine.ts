import { PlayerSave } from '../../extension/storage/playerSave';
import { DAILY_CHALLENGES, DailyChallengeDef } from '../config/dailyChallengeConfig';
import { EventBus } from './EventBus';

export class DailyChallengeEngine {
  /**
   * Returns today's date key in YYYY-MM-DD format (local time)
   */
  public static getTodayDateKey(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Deterministically selects a daily challenge for a given date string
   */
  public static getChallengeForDate(dateKey: string): DailyChallengeDef {
    // Deterministic hash based on date string
    let hash = 0;
    for (let i = 0; i < dateKey.length; i++) {
      hash = (hash << 5) - hash + dateKey.charCodeAt(i);
      hash |= 0;
    }
    const index = Math.abs(hash) % DAILY_CHALLENGES.length;
    return DAILY_CHALLENGES[index];
  }

  /**
   * Synchronizes the daily challenge state in the player save.
   * If the saved date is not today, resets to today's challenge.
   */
  public static syncDailyChallenge(save: PlayerSave): DailyChallengeDef {
    const today = this.getTodayDateKey();
    const challenge = this.getChallengeForDate(today);

    if (save.daily.dateKey !== today) {
      save.daily = {
        dateKey: today,
        challengeId: challenge.id,
        progress: 0,
        target: challenge.target,
        completed: false,
      };
    } else {
      // Ensure target & challengeId match
      save.daily.target = challenge.target;
      save.daily.challengeId = challenge.id;
    }

    return challenge;
  }

  /**
   * Updates daily challenge progress with results from a completed run.
   * Returns true if the challenge was just completed.
   */
  public static updateProgress(
    save: PlayerSave,
    run: {
      height: number;
      durationMs: number;
      insectsCollected: number;
      highestCombo: number;
    }
  ): boolean {
    const challenge = this.syncDailyChallenge(save);

    if (save.daily.completed) {
      return false;
    }

    let newlyCompleted = false;

    switch (challenge.type) {
      case 'height':
        save.daily.progress = Math.max(save.daily.progress, run.height);
        break;
      case 'insects':
        save.daily.progress = Math.min(save.daily.target, save.daily.progress + run.insectsCollected);
        break;
      case 'duration':
        save.daily.progress = Math.max(save.daily.progress, Math.floor(run.durationMs / 1000));
        break;
      case 'combo':
        save.daily.progress = Math.max(save.daily.progress, run.highestCombo);
        break;
    }

    if (save.daily.progress >= save.daily.target && !save.daily.completed) {
      save.daily.progress = save.daily.target;
      save.daily.completed = true;
      newlyCompleted = true;
      EventBus.emit('daily-challenge-completed', {
        challengeId: challenge.id,
        title: challenge.title,
      });
    }

    return newlyCompleted;
  }
}
