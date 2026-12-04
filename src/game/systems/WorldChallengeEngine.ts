import { PlayerSave } from '../../extension/storage/playerSave';
import { WORLD_CHALLENGES, WorldChallengeDef } from '../config/worldChallengeConfig';
import { EventBus } from './EventBus';

export class WorldChallengeEngine {
  public static getChallengesForWorld(worldId: string): WorldChallengeDef[] {
    return WORLD_CHALLENGES.filter((c) => c.worldId === worldId);
  }

  public static updateProgress(
    save: PlayerSave,
    run: {
      worldId: string;
      height: number;
      durationMs: number;
      insectsCollected: number;
      highestCombo: number;
    },
  ): string[] {
    if (!save.worldChallenges) {
      save.worldChallenges = {};
    }

    const challenges = this.getChallengesForWorld(run.worldId);
    const newlyCompleted: string[] = [];

    for (const challenge of challenges) {
      const existing = save.worldChallenges[challenge.id] ?? {
        progress: 0,
        completed: false,
      };

      if (existing.completed) {
        save.worldChallenges[challenge.id] = existing;
        continue;
      }

      switch (challenge.type) {
        case 'height':
          existing.progress = Math.max(existing.progress, run.height);
          break;
        case 'insects':
          existing.progress = Math.min(
            challenge.target,
            existing.progress + run.insectsCollected,
          );
          break;
        case 'duration':
          existing.progress = Math.max(
            existing.progress,
            Math.floor(run.durationMs / 1000),
          );
          break;
        case 'combo':
          existing.progress = Math.max(existing.progress, run.highestCombo);
          break;
      }

      if (existing.progress >= challenge.target) {
        existing.progress = challenge.target;
        existing.completed = true;
        newlyCompleted.push(challenge.id);
        EventBus.emit('world-challenge-completed', {
          challengeId: challenge.id,
          worldId: challenge.worldId,
          title: challenge.title,
        });
      }

      save.worldChallenges[challenge.id] = existing;
    }

    return newlyCompleted;
  }
}
