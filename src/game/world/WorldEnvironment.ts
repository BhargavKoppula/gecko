import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig';
import { WorldEnvironmentConfig } from './types';

interface ParallaxLayer {
  sprite: Phaser.GameObjects.TileSprite;
  speed: number;
}

export class WorldEnvironment {
  private layers: ParallaxLayer[] = [];
  private ambientEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  public load(scene: Phaser.Scene, worldId: string, config: WorldEnvironmentConfig): void {
    this.dispose();

    const fallbackWorld = 'jungle';

    for (const def of config.parallaxLayers) {
      const preferredKey = `parallax-${worldId}-${def.suffix}`;
      const fallbackKey = `parallax-${fallbackWorld}-${def.suffix}`;
      const key = scene.textures.exists(preferredKey) ? preferredKey : fallbackKey;

      if (!scene.textures.exists(key)) continue;

      const sprite = scene.add.tileSprite(
        GAME_WIDTH / 2,
        GAME_HEIGHT / 2,
        GAME_WIDTH,
        GAME_HEIGHT,
        key,
      );
      sprite.setScrollFactor(0);
      sprite.setDepth(def.depth);
      this.layers.push({ sprite, speed: def.speed });
    }

    if (config.ambientParticles) {
      const p = config.ambientParticles;
      const particleKey = scene.textures.exists(p.textureKey) ? p.textureKey : p.fallbackKey;
      if (scene.textures.exists(particleKey)) {
        this.ambientEmitter = scene.add.particles(0, 0, particleKey, {
          x: { min: 0, max: GAME_WIDTH },
          y: { min: 0, max: GAME_HEIGHT },
          lifespan: p.lifespan,
          speed: { min: p.speedMin, max: p.speedMax },
          scale: { start: p.scaleStart, end: p.scaleEnd },
          alpha: { start: p.alphaStart, end: p.alphaEnd },
          frequency: p.frequency,
          blendMode: 'ADD',
        });
        this.ambientEmitter.setScrollFactor(0);
        this.ambientEmitter.setDepth(-5);
      }
    }
  }

  public update(cameraScrollY: number): void {
    for (let i = 0; i < this.layers.length; i++) {
      const layer = this.layers[i];
      layer.sprite.tilePositionY = cameraScrollY * layer.speed;
    }
  }

  public dispose(): void {
    for (let i = 0; i < this.layers.length; i++) {
      this.layers[i].sprite.destroy();
    }
    this.layers = [];

    if (this.ambientEmitter) {
      this.ambientEmitter.destroy();
      this.ambientEmitter = null;
    }
  }
}
