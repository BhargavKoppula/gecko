import { PlayerSave } from '../../extension/storage/playerSave';
import { ADVENTURE_LEVELS } from './adventureLevels';
import { AdventureLevelDef } from './types';
import { EventBus } from '../systems/EventBus';

export class AdventureEngine {
  public static isStageUnlocked(save: PlayerSave, level: AdventureLevelDef): boolean {
    if (level.stageNumber <= 1) return true;
    const prev = ADVENTURE_LEVELS.find((l) => l.stageNumber === level.stageNumber - 1);
    if (!prev) return true;
    return Boolean(save.adventureCompletedIds?.includes(prev.id));
  }

  public static isStageCompleted(save: PlayerSave, levelId: string): boolean {
    return Boolean(save.adventureCompletedIds?.includes(levelId));
  }

  public static evaluateCompletion(
    save: PlayerSave,
    level: AdventureLevelDef,
    run: { height: number; insectsCollected: number },
  ): boolean {
    if (run.height < level.targetHeight || run.insectsCollected < level.requiredInsects) {
      return false;
    }

    if (!save.adventureCompletedIds) {
      save.adventureCompletedIds = [];
    }

    if (!save.adventureCompletedIds.includes(level.id)) {
      save.adventureCompletedIds.push(level.id);
      EventBus.emit('adventure-stage-completed', {
        levelId: level.id,
        name: level.name,
        stageNumber: level.stageNumber,
      });
      return true;
    }

    return false;
  }
}
