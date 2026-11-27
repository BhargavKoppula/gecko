import { WorldDefinition } from '../types';
import { LowGravityMechanic } from '../mechanics/LowGravityMechanic';

export const COSMOS_WORLD_DEF: WorldDefinition = {
  id: 'cosmos',
  name: 'Cosmic Frontier',
  tagline: 'Stellar nebula & floating stardust.',
  description:
    'Weightless cosmic crystal monoliths orbiting a radiant spiraling galaxy in infinite deep space.',
  themeColor: '#818cf8',
  isImplemented: true,
  unlockRequirement: 'Unlock 4 worlds',
  assetKeys: [
    'parallax-cosmos-far',
    'parallax-cosmos-mid',
    'parallax-cosmos-near',
    'sparkle',
    'dust',
  ],
  environment: {
    parallaxLayers: [
      { suffix: 'far', depth: -10, speed: 0.08 },
      { suffix: 'mid', depth: -9, speed: 0.25 },
      { suffix: 'near', depth: -8, speed: 0.55 },
    ],
    ambientParticles: {
      textureKey: 'sparkle',
      fallbackKey: 'dust',
      frequency: 380,
      lifespan: 3800,
      speedMin: 6,
      speedMax: 18,
      scaleStart: 0.6,
      scaleEnd: 0,
      alphaStart: 0.85,
      alphaEnd: 0,
    },
    ambientTint: '#818cf8',
  },
  mechanics: [new LowGravityMechanic()],
  spawnConfig: {
    basicWeight: 0.38,
    smallWeight: 0.25,
    movingWeight: 0.25,
    crumblyWeight: 0.12,
    hazardEnabled: true,
    rareCreatureChance: 0.16,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
