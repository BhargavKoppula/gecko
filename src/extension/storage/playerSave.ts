export interface RunRecord {
  id: string;
  timestamp: number;
  height: number;
  score: number;
  durationMs: number;
  insectsCollected: number;
  geckoId: string;
  worldId: string;
  deathReason: 'fall' | 'hazard';
}

export interface PlayerStats {
  totalRuns: number;
  totalHeight: number;
  bestHeight: number;
  highScore: number;
  totalPlayTimeMs: number;
  insectsCollected: number;
  goldenInsectsCollected: number;
  highestCombo: number;
  longestRunMs: number;
  spidersEncountered: number;
}

export interface DailyChallengeState {
  dateKey: string; // YYYY-MM-DD
  challengeId: string;
  progress: number;
  target: number;
  completed: boolean;
}

export interface WorldMasteryStats {
  runs: number;
  bestHeight: number;
  totalPlayTimeMs: number;
  insectsCollected: number;
}

export interface PlayerSave {
  version: number;
  stats: PlayerStats;
  selected: {
    geckoId: string;
    worldId: string;
  };
  unlocked: {
    geckoIds: string[];
    worldIds: string[];
    achievementIds: string[];
  };
  discoveries: {
    creatureIds: string[];
    worldIdsPlayed: string[];
  };
  daily: DailyChallengeState;
  worldChallenges?: Record<string, { progress: number; completed: boolean }>;
  worldMastery?: Record<string, WorldMasteryStats>;
  adventureCompletedIds?: string[];
  history: RunRecord[];
  settings: {
    soundMuted: boolean;
  };
}

export const CURRENT_SAVE_VERSION = 2;

export const DEFAULT_PLAYER_SAVE: PlayerSave = {
  version: CURRENT_SAVE_VERSION,
  stats: {
    totalRuns: 0,
    totalHeight: 0,
    bestHeight: 0,
    highScore: 0,
    totalPlayTimeMs: 0,
    insectsCollected: 0,
    goldenInsectsCollected: 0,
    highestCombo: 1,
    longestRunMs: 0,
    spidersEncountered: 0,
  },
  selected: {
    geckoId: 'classic',
    worldId: 'jungle',
  },
  unlocked: {
    geckoIds: ['classic'],
    worldIds: ['jungle'],
    achievementIds: [],
  },
  discoveries: {
    creatureIds: ['fly'],
    worldIdsPlayed: ['jungle'],
  },
  daily: {
    dateKey: '',
    challengeId: '',
    progress: 0,
    target: 0,
    completed: false,
  },
  history: [],
  settings: {
    soundMuted: false,
  },
};
