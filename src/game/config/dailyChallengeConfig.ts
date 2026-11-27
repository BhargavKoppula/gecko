export type ChallengeType = 'height' | 'insects' | 'duration' | 'combo';

export interface DailyChallengeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: ChallengeType;
  target: number;
}

export const DAILY_CHALLENGES: DailyChallengeDef[] = [
  {
    id: 'daily_reach_600m',
    title: 'High Peak',
    description: 'Reach 600m in a single climb',
    icon: '🏔️',
    type: 'height',
    target: 600,
  },
  {
    id: 'daily_reach_1000m',
    title: 'Summit Bound',
    description: 'Reach 1,000m in a single climb',
    icon: '🧗',
    type: 'height',
    target: 1000,
  },
  {
    id: 'daily_collect_20',
    title: 'Hungry Hunter',
    description: 'Collect 20 insects today',
    icon: '🪰',
    type: 'insects',
    target: 20,
  },
  {
    id: 'daily_collect_35',
    title: 'Feast of the Canopy',
    description: 'Collect 35 insects today',
    icon: '🐛',
    type: 'insects',
    target: 35,
  },
  {
    id: 'daily_survive_60s',
    title: 'Patient Climber',
    description: 'Survive 60 seconds in a single climb',
    icon: '⏱️',
    type: 'duration',
    target: 60,
  },
  {
    id: 'daily_survive_90s',
    title: 'Endurance Test',
    description: 'Survive 90 seconds in a single climb',
    icon: '⏳',
    type: 'duration',
    target: 90,
  },
  {
    id: 'daily_combo_3x',
    title: 'Quick Reflexes',
    description: 'Achieve a 3× combo in a climb',
    icon: '⚡',
    type: 'combo',
    target: 3,
  },
  {
    id: 'daily_combo_5x',
    title: 'Apex Predator',
    description: 'Achieve a 5× combo in a climb',
    icon: '🔥',
    type: 'combo',
    target: 5,
  },
];
