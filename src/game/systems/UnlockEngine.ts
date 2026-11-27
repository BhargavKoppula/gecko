import { PlayerSave, RunRecord } from '../../extension/storage/playerSave';
import { UNLOCK_CONFIG, UnlockRule, UnlockRequirement } from '../config/unlockConfig';
import { AchievementEngine } from './AchievementEngine';
import { EventBus } from './EventBus';

export interface UnlockProgress {
  current: number;
  target: number;
  percentage: number;
  isSatisfied: boolean;
  description: string;
}

export interface RuleEvaluation {
  id: string;
  category: 'gecko' | 'world' | 'achievement';
  isUnlocked: boolean;
  canUnlockNow: boolean;
  progressList: UnlockProgress[];
}

export class UnlockEngine {
  /**
   * Retrieves the current numeric metric for a given requirement type
   */
  public static getCurrentValue(type: string, save: PlayerSave): number {
    switch (type) {
      case 'totalRuns':
        return save.stats.totalRuns;
      case 'bestHeight':
        return save.stats.bestHeight;
      case 'totalHeight':
        return save.stats.totalHeight;
      case 'insectsCollected':
        return save.stats.insectsCollected;
      case 'highestCombo':
        return save.stats.highestCombo;
      case 'achievementsCount':
        return save.unlocked.achievementIds.length;
      case 'worldsDiscovered':
        return save.discoveries.worldIdsPlayed.length;
      case 'initial':
        return 1;
      default:
        return 0;
    }
  }

  /**
   * Evaluates the progress and unlock state of a rule
   */
  public static evaluateRule(rule: UnlockRule, save: PlayerSave): RuleEvaluation {
    const isAlreadyUnlocked =
      rule.category === 'gecko'
        ? save.unlocked.geckoIds.includes(rule.id)
        : rule.category === 'world'
        ? save.unlocked.worldIds.includes(rule.id)
        : save.unlocked.achievementIds.includes(rule.id);

    const progressList: UnlockProgress[] = rule.requirements.map((req) => {
      if (req.type === 'initial') {
        return {
          current: 1,
          target: 1,
          percentage: 100,
          isSatisfied: true,
          description: req.description,
        };
      }

      const current = this.getCurrentValue(req.type, save);
      const isSatisfied = current >= req.target;
      const percentage = Math.min(100, Math.floor((current / req.target) * 100));

      return {
        current,
        target: req.target,
        percentage,
        isSatisfied,
        description: req.description,
      };
    });

    const canUnlockNow = progressList.every((p) => p.isSatisfied);

    return {
      id: rule.id,
      category: rule.category,
      isUnlocked: isAlreadyUnlocked,
      canUnlockNow,
      progressList,
    };
  }

  /**
   * Evaluates all unlock rules against the current player save.
   * If any items newly qualify for unlock, updates the save, notifies listeners, and prevents duplicates.
   * Returns newly unlocked item IDs with their categories.
   */
  public static checkAndApplyUnlocks(
    save: PlayerSave
  ): { newlyUnlockedGeckos: string[]; newlyUnlockedWorlds: string[] } {
    const newlyUnlockedGeckos: string[] = [];
    const newlyUnlockedWorlds: string[] = [];

    UNLOCK_CONFIG.forEach((rule) => {
      const evaluation = this.evaluateRule(rule, save);

      if (!evaluation.isUnlocked && evaluation.canUnlockNow) {
        if (rule.category === 'gecko') {
          save.unlocked.geckoIds.push(rule.id);
          newlyUnlockedGeckos.push(rule.id);
          EventBus.emit('unlock-item', { id: rule.id, category: 'gecko' });
        } else if (rule.category === 'world') {
          save.unlocked.worldIds.push(rule.id);
          newlyUnlockedWorlds.push(rule.id);
          EventBus.emit('unlock-item', { id: rule.id, category: 'world' });
        }
      }
    });

    return { newlyUnlockedGeckos, newlyUnlockedWorlds };
  }

  /**
   * Records a validated completed run, updates persistent metrics, and triggers unlock checks
   */
  public static recordCompletedRun(
    save: PlayerSave,
    run: Omit<RunRecord, 'id' | 'timestamp'> & {
      goldenInsectsCollected?: number;
      highestCombo?: number;
    }
  ): {
    updatedSave: PlayerSave;
    newlyUnlockedGeckos: string[];
    newlyUnlockedWorlds: string[];
    newlyUnlockedAchievements: string[];
    isNewHighScore: boolean;
    isNewBestHeight: boolean;
  } {
    const fullRun: RunRecord = {
      id: `run_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      height: run.height,
      score: run.score,
      durationMs: run.durationMs,
      insectsCollected: run.insectsCollected,
      geckoId: run.geckoId,
      worldId: run.worldId,
      deathReason: run.deathReason,
    };

    // Update stats
    save.stats.totalRuns += 1;
    save.stats.totalHeight += run.height;
    save.stats.totalPlayTimeMs += run.durationMs;
    save.stats.insectsCollected += run.insectsCollected;

    if (run.goldenInsectsCollected && run.goldenInsectsCollected > 0) {
      save.stats.goldenInsectsCollected += run.goldenInsectsCollected;
      if (!save.discoveries.creatureIds.includes('golden_firefly')) {
        save.discoveries.creatureIds.push('golden_firefly');
      }
    }

    if (run.highestCombo && run.highestCombo > save.stats.highestCombo) {
      save.stats.highestCombo = run.highestCombo;
    }

    if (run.height >= 5000 && !save.discoveries.creatureIds.includes('dragonfly')) {
      save.discoveries.creatureIds.push('dragonfly');
    }

    let isNewHighScore = false;
    let isNewBestHeight = false;

    if (run.score > save.stats.highScore) {
      save.stats.highScore = run.score;
      isNewHighScore = true;
    }

    if (run.height > save.stats.bestHeight) {
      save.stats.bestHeight = run.height;
      isNewBestHeight = true;
    }

    if (run.durationMs > save.stats.longestRunMs) {
      save.stats.longestRunMs = run.durationMs;
    }

    // Add run to history (capped at 20)
    save.history.push(fullRun);
    if (save.history.length > 20) {
      save.history = save.history.slice(-20);
    }

    // Track world discovery
    if (!save.discoveries.worldIdsPlayed.includes(run.worldId)) {
      save.discoveries.worldIdsPlayed.push(run.worldId);
    }

    // Evaluate achievements first (as achievements count can unlock worlds like Cyber Rooftops)
    const newlyUnlockedAchievements = AchievementEngine.checkAndApplyAchievements(save);

    // Evaluate unlocks
    const { newlyUnlockedGeckos, newlyUnlockedWorlds } = this.checkAndApplyUnlocks(save);

    return {
      updatedSave: save,
      newlyUnlockedGeckos,
      newlyUnlockedWorlds,
      newlyUnlockedAchievements,
      isNewHighScore,
      isNewBestHeight,
    };
  }
}
