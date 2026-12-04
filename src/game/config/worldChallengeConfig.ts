import { ChallengeType } from './dailyChallengeConfig';
import { WorldId } from '../world/types';

export interface WorldChallengeDef {
  id: string;
  worldId: WorldId;
  title: string;
  description: string;
  type: ChallengeType;
  target: number;
}

export const WORLD_CHALLENGES: WorldChallengeDef[] = [
  // Ancient Jungle
  {
    id: 'jungle_height_500',
    worldId: 'jungle',
    title: 'Canopy Explorer',
    description: 'Reach 500m in Ancient Jungle',
    type: 'height',
    target: 500,
  },
  {
    id: 'jungle_insects_15',
    worldId: 'jungle',
    title: 'Jungle Forager',
    description: 'Collect 15 insects in Ancient Jungle',
    type: 'insects',
    target: 15,
  },
  // Sunbaked Canyon
  {
    id: 'desert_height_600',
    worldId: 'desert',
    title: 'Canyon Climber',
    description: 'Reach 600m in Sunbaked Canyon',
    type: 'height',
    target: 600,
  },
  {
    id: 'desert_combo_3',
    worldId: 'desert',
    title: 'Sandstorm Reflexes',
    description: 'Achieve a 3× combo in Sunbaked Canyon',
    type: 'combo',
    target: 3,
  },
  // Glacial Spires
  {
    id: 'frozen_height_700',
    worldId: 'frozen_peaks',
    title: 'Frostbite Ascent',
    description: 'Reach 700m in Glacial Spires',
    type: 'height',
    target: 700,
  },
  {
    id: 'frozen_duration_45',
    worldId: 'frozen_peaks',
    title: 'Glacial Endurance',
    description: 'Survive 45s in Glacial Spires',
    type: 'duration',
    target: 45,
  },
  // Magma Cavern
  {
    id: 'volcano_height_800',
    worldId: 'volcano',
    title: 'Caldera Runner',
    description: 'Reach 800m in Magma Cavern',
    type: 'height',
    target: 800,
  },
  {
    id: 'volcano_insects_25',
    worldId: 'volcano',
    title: 'Ember Hunter',
    description: 'Collect 25 insects in Magma Cavern',
    type: 'insects',
    target: 25,
  },
  // Neon Rooftops
  {
    id: 'rooftops_height_900',
    worldId: 'rooftops',
    title: 'Skyline Runner',
    description: 'Reach 900m in Neon Rooftops',
    type: 'height',
    target: 900,
  },
  {
    id: 'rooftops_combo_4',
    worldId: 'rooftops',
    title: 'Neon Overdrive',
    description: 'Achieve a 4× combo in Neon Rooftops',
    type: 'combo',
    target: 4,
  },
  // Cosmic Frontier
  {
    id: 'cosmos_height_1000',
    worldId: 'cosmos',
    title: 'Starlight Ascent',
    description: 'Reach 1,000m in Cosmic Frontier',
    type: 'height',
    target: 1000,
  },
  {
    id: 'cosmos_duration_60',
    worldId: 'cosmos',
    title: 'Void Voyager',
    description: 'Survive 60s in Cosmic Frontier',
    type: 'duration',
    target: 60,
  },
];
