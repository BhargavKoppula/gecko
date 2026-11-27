import Phaser from 'phaser';
import { Gecko } from '../entities/Gecko';

export type WorldId =
  | 'jungle'
  | 'desert'
  | 'frozen_peaks'
  | 'volcano'
  | 'rooftops'
  | 'cosmos';

export interface WorldContext {
  scene: Phaser.Scene;
  player: Gecko;
  platforms: Phaser.Physics.Arcade.Group;
  insects: Phaser.Physics.Arcade.Group;
  hazards: Phaser.Physics.Arcade.Group;
  worldId: string;
}

export interface WorldMechanic {
  readonly id: string;
  initialise(context: WorldContext): void;
  update(time: number, delta: number, context: WorldContext): void;
  handleInteraction?(type: string, payload: unknown, context: WorldContext): void;
  reset(context: WorldContext): void;
  dispose(): void;
}

export interface ParallaxLayerConfig {
  suffix: 'far' | 'mid' | 'near';
  depth: number;
  speed: number;
}

export interface AmbientParticleConfig {
  textureKey: string;
  fallbackKey: string;
  frequency: number;
  lifespan: number;
  speedMin: number;
  speedMax: number;
  scaleStart: number;
  scaleEnd: number;
  alphaStart: number;
  alphaEnd: number;
}

export interface WorldEnvironmentConfig {
  parallaxLayers: ParallaxLayerConfig[];
  ambientParticles: AmbientParticleConfig | null;
  ambientTint?: string;
  ambienceSoundId?: string;
}

export interface SpawnConfig {
  basicWeight: number;
  smallWeight: number;
  movingWeight: number;
  crumblyWeight: number;
  hazardEnabled: boolean;
  rareCreatureChance: number;
}

export interface WorldDefinition {
  id: WorldId;
  name: string;
  tagline: string;
  description: string;
  themeColor: string;
  isImplemented: boolean;
  unlockRequirement: string;
  assetKeys: string[];
  environment: WorldEnvironmentConfig;
  mechanics: WorldMechanic[];
  spawnConfig: SpawnConfig;
  challenges: string[];
  discoveryCatalogue: string[];
}
