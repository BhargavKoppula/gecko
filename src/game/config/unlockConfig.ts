import { PlayerSave } from '../../extension/storage/playerSave';

export type RequirementType =
  | 'totalRuns'
  | 'bestHeight'
  | 'totalHeight'
  | 'insectsCollected'
  | 'highestCombo'
  | 'achievementsCount'
  | 'worldsDiscovered'
  | 'initial';

export interface UnlockRequirement {
  type: RequirementType;
  target: number;
  description: string;
}

export interface UnlockRule {
  id: string; // Target ID to unlock (e.g. character ID or world ID)
  category: 'gecko' | 'world' | 'achievement';
  requirements: UnlockRequirement[]; // Evaluated as AND (all must be satisfied)
}

// Configurable unlock rules as specified in Section 4 of master specification
export const UNLOCK_CONFIG: UnlockRule[] = [
  // Characters
  {
    id: 'classic',
    category: 'gecko',
    requirements: [{ type: 'initial', target: 0, description: 'Available initially' }],
  },
  {
    id: 'desert',
    category: 'gecko',
    requirements: [{ type: 'totalRuns', target: 10, description: 'Complete 10 runs' }],
  },
  {
    id: 'frost',
    category: 'gecko',
    requirements: [{ type: 'totalRuns', target: 25, description: 'Complete 25 runs' }],
  },
  {
    id: 'neon',
    category: 'gecko',
    requirements: [{ type: 'totalRuns', target: 50, description: 'Complete 50 runs' }],
  },
  {
    id: 'golden',
    category: 'gecko',
    requirements: [{ type: 'totalRuns', target: 100, description: 'Complete 100 runs' }],
  },
  {
    id: 'shadow',
    category: 'gecko',
    requirements: [{ type: 'bestHeight', target: 2500, description: 'Reach 2,500m in a single run' }],
  },

  // Worlds
  {
    id: 'jungle',
    category: 'world',
    requirements: [{ type: 'initial', target: 0, description: 'Available initially' }],
  },
  {
    id: 'desert',
    category: 'world',
    requirements: [{ type: 'totalRuns', target: 50, description: 'Complete 50 runs' }],
  },
  {
    id: 'frozen_peaks',
    category: 'world',
    requirements: [{ type: 'totalRuns', target: 100, description: 'Complete 100 runs' }],
  },
  {
    id: 'volcano',
    category: 'world',
    requirements: [{ type: 'bestHeight', target: 2000, description: 'Reach 2,000m in a single run' }],
  },
  {
    id: 'rooftops',
    category: 'world',
    requirements: [{ type: 'achievementsCount', target: 10, description: 'Complete 10 achievements' }],
  },
  {
    id: 'cosmos',
    category: 'world',
    requirements: [{ type: 'worldsDiscovered', target: 5, description: 'Play in all other initial worlds' }],
  },
];
