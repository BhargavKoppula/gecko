import { WorldDefinition } from '../types';
import { SlipperyIceMechanic } from '../mechanics/SlipperyIceMechanic';
import { WindGustMechanic } from '../mechanics/WindGustMechanic';

export const GLACIAL_WORLD_DEF: WorldDefinition = {
  id: 'frozen_peaks',
  name: 'Glacial Spires',
  tagline: 'Permafrost & biting blizzard cliffs.',
  description:
    'Sub-zero crystalline crags enveloped in dancing frost flurries and sheer ice sheets.',
  themeColor: '#38bdf8',
  isImplemented: true,
  unlockRequirement: 'Reach 1,000m total height',
  assetKeys: [
    'parallax-frozen_peaks-far',
    'parallax-frozen_peaks-mid',
    'parallax-frozen_peaks-near',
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
      frequency: 360,
      lifespan: 3400,
      speedMin: 12,
      speedMax: 30,
      scaleStart: 0.55,
      scaleEnd: 0,
      alphaStart: 0.75,
      alphaEnd: 0,
    },
    ambientTint: '#38bdf8',
  },
  mechanics: [
    new SlipperyIceMechanic(),
    new WindGustMechanic({ id: 'glacial-snow-gust', tint: 0xbae6fd, force: 34 }),
  ],
  spawnConfig: {
    basicWeight: 0.45,
    smallWeight: 0.25,
    movingWeight: 0.18,
    crumblyWeight: 0.12,
    hazardEnabled: true,
    rareCreatureChance: 0.1,
  },
  challenges: ['climb_height', 'collect_insects', 'combo_streak'],
  discoveryCatalogue: ['fly', 'mosquito', 'butterfly', 'moth', 'beetle', 'firefly'],
};
