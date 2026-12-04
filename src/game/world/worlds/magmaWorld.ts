import { WorldDefinition } from '../types';
import { ThermalUpdraftMechanic } from '../mechanics/ThermalUpdraftMechanic';
import { HeatedPlatformMechanic } from '../mechanics/HeatedPlatformMechanic';

export const MAGMA_WORLD_DEF: WorldDefinition = {
  id: 'volcano',
  name: 'Magma Cavern',
  tagline: 'Smoldering obsidian & volcanic vents.',
  description:
    'Black basalt pillars illuminated by molten magma rifts and ascending sparks in the caldera depths.',
  themeColor: '#ef4444',
  isImplemented: true,
  unlockRequirement: 'Reach 1,500m total height',
  assetKeys: [
    'parallax-volcano-far',
    'parallax-volcano-mid',
    'parallax-volcano-near',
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
      frequency: 420,
      lifespan: 2800,
      speedMin: 18,
      speedMax: 42,
      scaleStart: 0.65,
      scaleEnd: 0,
      alphaStart: 0.8,
      alphaEnd: 0,
    },
    ambientTint: '#ef4444',
  },
  mechanics: [new ThermalUpdraftMechanic(), new HeatedPlatformMechanic()],
  spawnConfig: {
    basicWeight: 0.42,
    smallWeight: 0.24,
    movingWeight: 0.2,
    crumblyWeight: 0.14,
    hazardEnabled: true,
    rareCreatureChance: 0.12,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
