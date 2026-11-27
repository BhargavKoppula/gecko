import Phaser from 'phaser';
import { AssetGenerator } from '../utils/assetGenerator';
import { EventBus } from '../systems/EventBus';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  public create(): void {
    AssetGenerator.generateAll(this);
    EventBus.emit('scene-ready', this);
    this.scene.start('GameScene');
  }
}
