import { PlatformGenerator } from '../systems/PlatformGenerator';
import { SpawnConfig } from './types';

export class SpawnDirector {
  private generator: PlatformGenerator;
  private activeConfig: SpawnConfig | null = null;

  constructor(generator: PlatformGenerator) {
    this.generator = generator;
  }

  public configure(startY: number, worldId: string, config: SpawnConfig): void {
    this.activeConfig = config;
    this.generator.init(startY, worldId);
  }

  public update(cameraScrollY: number): void {
    this.generator.update(cameraScrollY);
  }

  public getConfig(): SpawnConfig | null {
    return this.activeConfig;
  }
}
