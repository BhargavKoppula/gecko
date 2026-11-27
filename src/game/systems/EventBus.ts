import Phaser from 'phaser';

// Global EventBus for React <-> Phaser communication
export const EventBus = new Phaser.Events.EventEmitter();
