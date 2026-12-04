import { WorldDefinition } from '../types';
import { NeonPulseMechanic } from '../mechanics/NeonPulseMechanic';
import { VentBounceMechanic } from '../mechanics/VentBounceMechanic';

export const ROOFTOPS_WORLD_DEF: WorldDefinition = {
  id: 'rooftops',
  name: 'Neon Rooftops',
  tagline: 'Neon spires against the midnight grid.',
  description:
    'Futuristic skyscraper scaffolding bathed in electric magenta signage, rain slick, and city smog.',
  themeColor: '#c084fc',
  isImplemented: true,
  unlockRequirement: 'Complete 5 Daily Challenges',
  assetKeys: [
    'parallax-rooftops-far',
    'parallax-rooftops-mid',
    'parallax-rooftops-near',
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
      frequency: 440,
      lifespan: 2400,
      speedMin: 25,
      speedMax: 55,
      scaleStart: 0.55,
      scaleEnd: 0,
      alphaStart: 0.7,
      alphaEnd: 0,
    },
    ambientTint: '#c084fc',
  },
  mechanics: [new NeonPulseMechanic(), new VentBounceMechanic()],
  spawnConfig: {
    basicWeight: 0.4,
    smallWeight: 0.25,
    movingWeight: 0.25,
    crumblyWeight: 0.1,
    hazardEnabled: true,
    rareCreatureChance: 0.14,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
