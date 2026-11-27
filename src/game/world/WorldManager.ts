import { WorldContext, WorldDefinition, WorldMechanic } from './types';
import { WorldRegistry } from './WorldRegistry';
import { WorldEnvironment } from './WorldEnvironment';

export class WorldManager {
  private activeWorld: WorldDefinition | null = null;
  private activeMechanics: WorldMechanic[] = [];
  private environment: WorldEnvironment = new WorldEnvironment();
  private context: WorldContext | null = null;

  public loadWorld(worldId: string, context: WorldContext): WorldDefinition {
    this.unloadWorld();

    const definition = WorldRegistry.get(worldId);
    this.activeWorld = definition;
    this.context = { ...context, worldId: definition.id };

    try {
      this.environment.load(context.scene, definition.id, definition.environment);
    } catch (err) {
      console.error(`[WorldManager] Failed to load environment for "${definition.id}":`, err);
    }

    this.activeMechanics = [...definition.mechanics];
    for (const mechanic of this.activeMechanics) {
      try {
        mechanic.initialise(this.context);
      } catch (err) {
        console.error(`[WorldManager] Failed to initialise mechanic "${mechanic.id}":`, err);
      }
    }

    return definition;
  }

  public update(time: number, delta: number, cameraScrollY: number): void {
    this.environment.update(cameraScrollY);

    if (!this.context) return;
    for (let i = 0; i < this.activeMechanics.length; i++) {
      this.activeMechanics[i].update(time, delta, this.context);
    }
  }

  public handleInteraction(type: string, payload: unknown): void {
    if (!this.context) return;
    for (let i = 0; i < this.activeMechanics.length; i++) {
      this.activeMechanics[i].handleInteraction?.(type, payload, this.context);
    }
  }

  public reset(): void {
    if (!this.context) return;
    for (let i = 0; i < this.activeMechanics.length; i++) {
      this.activeMechanics[i].reset(this.context);
    }
  }

  public unloadWorld(): void {
    for (let i = 0; i < this.activeMechanics.length; i++) {
      try {
        this.activeMechanics[i].dispose();
      } catch (err) {
        console.error(`[WorldManager] Error disposing mechanic "${this.activeMechanics[i].id}":`, err);
      }
    }
    this.activeMechanics = [];
    this.environment.dispose();
    this.activeWorld = null;
    this.context = null;
  }

  public getActiveWorld(): WorldDefinition | null {
    return this.activeWorld;
  }
}
