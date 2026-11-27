import { PlayerSave } from '../../extension/storage/playerSave';
import { ACHIEVEMENTS, getAchievementMetric } from '../config/achievementConfig';
import { EventBus } from './EventBus';

export interface AchievementProgress {
  id: string;
  current: number;
  target: number;
  percentage: number;
  isUnlocked: boolean;
}

export class AchievementEngine {
  /**
   * Returns progress info for a single achievement
   */
  public static getProgress(id: string, save: PlayerSave): AchievementProgress | null {
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return null;

    const current = getAchievementMetric(def.requirement.type, save);
    const target = def.requirement.target;
    const isUnlocked = save.unlocked.achievementIds.includes(id);

    return {
      id,
      current,
      target,
      percentage: Math.min(100, Math.floor((current / target) * 100)),
      isUnlocked,
    };
  }

  /**
   * Checks all achievements against the current save state.
   * Grants any newly-qualified achievements (mutates save.unlocked.achievementIds).
   * Emits 'achievement-unlocked' events for each new achievement.
   * Returns array of newly unlocked achievement IDs.
   */
  public static checkAndApplyAchievements(save: PlayerSave): string[] {
    const newlyUnlocked: string[] = [];

    for (const def of ACHIEVEMENTS) {
      if (save.unlocked.achievementIds.includes(def.id)) continue;

      const current = getAchievementMetric(def.requirement.type, save);
      if (current >= def.requirement.target) {
        save.unlocked.achievementIds.push(def.id);
        newlyUnlocked.push(def.id);
        EventBus.emit('achievement-unlocked', { id: def.id, name: def.name, icon: def.icon });
      }
    }

    return newlyUnlocked;
  }
}
