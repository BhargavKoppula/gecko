import { WorldDefinition, WorldId } from './types';
import { JUNGLE_WORLD_DEF } from './worlds/jungleWorld';
import { CANYON_WORLD_DEF } from './worlds/canyonWorld';
import { GLACIAL_WORLD_DEF } from './worlds/glacialWorld';
import { MAGMA_WORLD_DEF } from './worlds/magmaWorld';
import { ROOFTOPS_WORLD_DEF } from './worlds/rooftopsWorld';
import { COSMOS_WORLD_DEF } from './worlds/cosmosWorld';

function createPlaceholderWorld(
  id: WorldId,
  name: string,
  tagline: string,
  description: string,
  themeColor: string,
  unlockRequirement: string,
): WorldDefinition {
  return {
    id,
    name,
    tagline,
    description,
    themeColor,
    isImplemented: false,
    unlockRequirement,
    assetKeys: [],
    environment: JUNGLE_WORLD_DEF.environment,
    mechanics: [],
    spawnConfig: JUNGLE_WORLD_DEF.spawnConfig,
    challenges: [],
    discoveryCatalogue: [],
  };
}

const WORLD_DEFINITIONS: Record<WorldId, WorldDefinition> = {
  jungle: JUNGLE_WORLD_DEF,
  desert: CANYON_WORLD_DEF,
  frozen_peaks: GLACIAL_WORLD_DEF,
  volcano: MAGMA_WORLD_DEF,
  rooftops: ROOFTOPS_WORLD_DEF,
  cosmos: COSMOS_WORLD_DEF,
};

export class WorldRegistry {
  public static get(worldId: string): WorldDefinition {
    const def = WORLD_DEFINITIONS[worldId as WorldId];
    return def ?? JUNGLE_WORLD_DEF;
  }

  public static getAll(): WorldDefinition[] {
    return Object.values(WORLD_DEFINITIONS);
  }

  public static getImplemented(): WorldDefinition[] {
    return Object.values(WORLD_DEFINITIONS).filter((w) => w.isImplemented);
  }

  public static has(worldId: string): boolean {
    return Object.prototype.hasOwnProperty.call(WORLD_DEFINITIONS, worldId);
  }
}
