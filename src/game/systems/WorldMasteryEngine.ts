import { PlayerSave, WorldMasteryStats } from '../../extension/storage/playerSave';
import { WorldChallengeEngine } from './WorldChallengeEngine';

export interface WorldMasterySummary {
  stats: WorldMasteryStats;
  challengesCompleted: number;
  challengesTotal: number;
  percent: number;
  tier: 'Novice' | 'Explorer' | 'Climber' | 'Master';
}

const EMPTY_MASTERY: WorldMasteryStats = {
  runs: 0,
  bestHeight: 0,
  totalPlayTimeMs: 0,
  insectsCollected: 0,
};

export class WorldMasteryEngine {
  public static recordRun(
    save: PlayerSave,
    run: {
      worldId: string;
      height: number;
      durationMs: number;
      insectsCollected: number;
    },
  ): void {
    if (!save.worldMastery) {
      save.worldMastery = {};
    }

    const current = save.worldMastery[run.worldId] ?? { ...EMPTY_MASTERY };
    current.runs += 1;
    current.bestHeight = Math.max(current.bestHeight, run.height);
    current.totalPlayTimeMs += run.durationMs;
    current.insectsCollected += run.insectsCollected;

    save.worldMastery[run.worldId] = current;
  }

  public static getSummary(save: PlayerSave, worldId: string): WorldMasterySummary {
    const stats = save.worldMastery?.[worldId] ?? { ...EMPTY_MASTERY };
    const challenges = WorldChallengeEngine.getChallengesForWorld(worldId);
    const challengesTotal = challenges.length;
    const challengesCompleted = challenges.filter(
      (c) => save.worldChallenges?.[c.id]?.completed,
    ).length;

    const heightScore = Math.min(1, stats.bestHeight / 1000) * 40;
    const runsScore = Math.min(1, stats.runs / 10) * 25;
    const challengeScore =
      challengesTotal > 0 ? (challengesCompleted / challengesTotal) * 35 : 0;

    const percent = Math.round(heightScore + runsScore + challengeScore);

    let tier: WorldMasterySummary['tier'] = 'Novice';
    if (percent >= 85) tier = 'Master';
    else if (percent >= 55) tier = 'Climber';
    else if (percent >= 25) tier = 'Explorer';

    return {
      stats,
      challengesCompleted,
      challengesTotal,
      percent,
      tier,
    };
  }
}
