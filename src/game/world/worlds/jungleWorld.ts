import { WorldDefinition } from '../types';

export const JUNGLE_WORLD_DEF: WorldDefinition = {
  id: 'jungle',
  name: 'Ancient Jungle',
  tagline: 'Vines, moss & towering canopy ruins.',
  description:
    'A lush ancient vertical temple smothered in emerald vines, damp mossy stone, and fluttering fireflies.',
  themeColor: '#22c55e',
  isImplemented: true,
  unlockRequirement: 'Unlocked by default',
  assetKeys: [
    'parallax-jungle-far',
    'parallax-jungle-mid',
    'parallax-jungle-near',
    'firefly',
    'dust',
  ],
  environment: {
    parallaxLayers: [
      { suffix: 'far', depth: -10, speed: 0.08 },
      { suffix: 'mid', depth: -9, speed: 0.25 },
      { suffix: 'near', depth: -8, speed: 0.55 },
    ],
    ambientParticles: {
      textureKey: 'firefly',
      fallbackKey: 'dust',
      frequency: 420,
      lifespan: 3600,
      speedMin: 8,
      speedMax: 24,
      scaleStart: 0.9,
      scaleEnd: 0,
      alphaStart: 0.85,
      alphaEnd: 0,
    },
    ambientTint: '#2ecc71',
  },
  mechanics: [],
  spawnConfig: {
    basicWeight: 0.55,
    smallWeight: 0.2,
    movingWeight: 0.15,
    crumblyWeight: 0.1,
    hazardEnabled: true,
    rareCreatureChance: 0.08,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
