import { WorldId } from '../world/types';

export interface AdventureLevelDef {
  id: string;
  worldId: WorldId;
  stageNumber: number;
  name: string;
  description: string;
  targetHeight: number;
  requiredInsects: number;
}
