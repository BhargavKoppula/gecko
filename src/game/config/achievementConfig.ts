import { PlayerSave } from '../../extension/storage/playerSave';

export type AchievementRequirementType =
  | 'totalRuns'
  | 'bestHeight'
  | 'insectsCollected'
  | 'goldenInsectsCollected'
  | 'highestCombo'
  | 'totalPlayTimeMs'
  | 'worldsDiscovered'
  | 'unlockedGeckos'
  | 'unlockedWorlds';

export interface AchievementDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  hidden: boolean;
  requirement: {
    type: AchievementRequirementType;
    target: number;
  };
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_climb',
    name: 'First Climb',
    description: 'Complete your first run.',
    icon: '🏁',
    hidden: false,
    requirement: { type: 'totalRuns', target: 1 },
  },
  {
    id: 'regular',
    name: 'Regular',
    description: 'Complete 10 runs.',
    icon: '🔄',
    hidden: false,
    requirement: { type: 'totalRuns', target: 10 },
  },
  {
    id: 'dedicated',
    name: 'Dedicated',
    description: 'Complete 50 runs.',
    icon: '💪',
    hidden: false,
    requirement: { type: 'totalRuns', target: 50 },
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: 'Complete 100 runs.',
    icon: '🏆',
    hidden: false,
    requirement: { type: 'totalRuns', target: 100 },
  },
  {
    id: 'high_flyer',
    name: 'High Flyer',
    description: 'Reach 1,000m in a single run.',
    icon: '🦅',
    hidden: false,
    requirement: { type: 'bestHeight', target: 1000 },
  },
  {
    id: 'sky_legend',
    name: 'Sky Legend',
    description: 'Reach 5,000m in a single run.',
    icon: '⭐',
    hidden: true,
    requirement: { type: 'bestHeight', target: 5000 },
  },
  {
    id: 'bug_hunter',
    name: 'Bug Hunter',
    description: 'Collect 100 insects in total.',
    icon: '🪰',
    hidden: false,
    requirement: { type: 'insectsCollected', target: 100 },
  },
  {
    id: 'collector',
    name: 'Collector',
    description: 'Collect 500 insects in total.',
    icon: '🐛',
    hidden: false,
    requirement: { type: 'insectsCollected', target: 500 },
  },
  {
    id: 'golden_touch',
    name: 'Golden Touch',
    description: 'Catch your first golden firefly.',
    icon: '✨',
    hidden: false,
    requirement: { type: 'goldenInsectsCollected', target: 1 },
  },
  {
    id: 'combo_master',
    name: 'Combo Master',
    description: 'Achieve a 5× combo multiplier.',
    icon: '⚡',
    hidden: false,
    requirement: { type: 'highestCombo', target: 5 },
  },
  {
    id: 'survivor',
    name: 'Survivor',
    description: 'Accumulate 5 minutes of total play time.',
    icon: '⏱️',
    hidden: false,
    requirement: { type: 'totalPlayTimeMs', target: 300000 },
  },
  {
    id: 'explorer',
    name: 'Explorer',
    description: 'Play in 5 different worlds.',
    icon: '🗺️',
    hidden: false,
    requirement: { type: 'worldsDiscovered', target: 5 },
  },
  {
    id: 'adventurer',
    name: 'Adventurer',
    description: 'Unlock all 6 gecko characters.',
    icon: '🦎',
    hidden: false,
    requirement: { type: 'unlockedGeckos', target: 6 },
  },
  {
    id: 'world_traveler',
    name: 'World Traveler',
    description: 'Unlock all 6 worlds.',
    icon: '🌍',
    hidden: true,
    requirement: { type: 'unlockedWorlds', target: 6 },
  },
];

/**
 * Returns the current numeric value for an achievement requirement type
 */
export function getAchievementMetric(type: AchievementRequirementType, save: PlayerSave): number {
  switch (type) {
    case 'totalRuns':
      return save.stats.totalRuns;
    case 'bestHeight':
      return save.stats.bestHeight;
    case 'insectsCollected':
      return save.stats.insectsCollected;
    case 'goldenInsectsCollected':
      return save.stats.goldenInsectsCollected;
    case 'highestCombo':
      return save.stats.highestCombo;
    case 'totalPlayTimeMs':
      return save.stats.totalPlayTimeMs;
    case 'worldsDiscovered':
      return save.discoveries.worldIdsPlayed.length;
    case 'unlockedGeckos':
      return save.unlocked.geckoIds.length;
    case 'unlockedWorlds':
      return save.unlocked.worldIds.length;
    default:
      return 0;
  }
}
