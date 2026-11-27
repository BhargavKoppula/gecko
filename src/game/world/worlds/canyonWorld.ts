import { WorldDefinition } from '../types';
import { WindGustMechanic } from '../mechanics/WindGustMechanic';

export const CANYON_WORLD_DEF: WorldDefinition = {
  id: 'desert',
  name: 'Sunbaked Canyon',
  tagline: 'Wind-carved cliffs & arid dunes.',
  description:
    'Towering terracotta sandstone canyons radiating stored desert warmth under relentless solar brilliance.',
  themeColor: '#f97316',
  isImplemented: true,
  unlockRequirement: 'Reach 500m in Ancient Jungle',
  assetKeys: [
    'parallax-desert-far',
    'parallax-desert-mid',
    'parallax-desert-near',
    'dust',
  ],
  environment: {
    parallaxLayers: [
      { suffix: 'far', depth: -10, speed: 0.08 },
      { suffix: 'mid', depth: -9, speed: 0.25 },
      { suffix: 'near', depth: -8, speed: 0.55 },
    ],
    ambientParticles: {
      textureKey: 'dust',
      fallbackKey: 'dust',
      frequency: 520,
      lifespan: 3000,
      speedMin: 10,
      speedMax: 28,
      scaleStart: 0.65,
      scaleEnd: 0,
      alphaStart: 0.5,
      alphaEnd: 0,
    },
    ambientTint: '#f97316',
  },
  mechanics: [new WindGustMechanic()],
  spawnConfig: {
    basicWeight: 0.45,
    smallWeight: 0.22,
    movingWeight: 0.15,
    crumblyWeight: 0.18,
    hazardEnabled: true,
    rareCreatureChance: 0.1,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
