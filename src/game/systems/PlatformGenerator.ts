import Phaser from 'phaser';
import { Platform, PlatformType } from '../entities/Platform';
import { Insect, InsectType } from '../entities/Insect';
import { SpiderHazard } from '../entities/SpiderHazard';
import {
  GAME_WIDTH,
  PLATFORM_CONFIG,
  DIFFICULTY_CONFIG,
  COLLECTIBLE_CONFIG,
  HAZARD_CONFIG,
} from '../config/gameConfig';

export class PlatformGenerator {
  private scene: Phaser.Scene;
  private platformsGroup: Phaser.Physics.Arcade.Group;
  private insectsGroup: Phaser.Physics.Arcade.Group;
  private hazardsGroup: Phaser.Physics.Arcade.Group;
  private highestY: number = 0;
  private startY: number = 0;
  private activeWorldId: string = 'jungle';

  constructor(
    scene: Phaser.Scene,
    platformsGroup: Phaser.Physics.Arcade.Group,
    insectsGroup: Phaser.Physics.Arcade.Group,
    hazardsGroup: Phaser.Physics.Arcade.Group
  ) {
    this.scene = scene;
    this.platformsGroup = platformsGroup;
    this.insectsGroup = insectsGroup;
    this.hazardsGroup = hazardsGroup;
  }

  public init(startY: number, worldId: string = 'jungle'): void {
    this.startY = startY;
    this.activeWorldId = worldId;
    this.platformsGroup.clear(true, true);
    this.insectsGroup.clear(true, true);
    this.hazardsGroup.clear(true, true);

    // Initial safe base platform right beneath gecko
    this.createPlatform(GAME_WIDTH / 2, startY, 'basic');
    this.highestY = startY;

    // Pre-generate initial set of climbable platforms
    for (let i = 0; i < PLATFORM_CONFIG.INITIAL_PLATFORM_COUNT; i++) {
      this.generateNextPlatform();
    }
  }

  public update(cameraScrollY: number): void {
    // Generate new platforms ahead of camera view
    while (this.highestY > cameraScrollY - PLATFORM_CONFIG.BUFFER_ABOVE_SCREEN) {
      this.generateNextPlatform();
    }

    // Clean up platforms that have scrolled far below visible camera
    const cleanupThresholdY = cameraScrollY + 760;
    this.platformsGroup.getChildren().forEach((child) => {
      const platform = child as Platform;
      if (platform.y > cleanupThresholdY) {
        platform.destroy();
      }
    });

    // Clean up insects that fell below camera
    this.insectsGroup.getChildren().forEach((child) => {
      const insect = child as Insect;
      if (insect.y > cleanupThresholdY) {
        insect.destroy();
      }
    });

    // Clean up hazards that fell below camera
    this.hazardsGroup.getChildren().forEach((child) => {
      const hazard = child as SpiderHazard;
      if (hazard.y > cleanupThresholdY) {
        hazard.destroy();
      }
    });
  }

  private generateNextPlatform(): void {
    // Current altitude in meters (10 px = 1 meter)
    const currentHeightMeters = Math.max(0, Math.floor((this.startY - this.highestY) / 10));

    // Dynamic vertical spacing based on height
    const minSpacing = PLATFORM_CONFIG.MIN_Y_DISTANCE;
    const maxSpacing = Math.min(
      PLATFORM_CONFIG.MAX_Y_DISTANCE,
      PLATFORM_CONFIG.MIN_Y_DISTANCE + 25 + Math.floor(currentHeightMeters / 150) * 4
    );

    const ySpacing = Phaser.Math.Between(minSpacing, maxSpacing);
    this.highestY -= ySpacing;

    // Pick platform type based on procedural difficulty
    const type = this.determinePlatformType(currentHeightMeters);

    // Platform placement with safety margins from walls
    const margin = type === 'small' ? 36 : 52;
    const x = Phaser.Math.Between(margin, GAME_WIDTH - margin);

    const platform = this.createPlatform(x, this.highestY, type);

    // Hazard Spawning Logic:
    // Only spawn on basic platforms to keep jumps fair, and only above START_HEIGHT (350m)
    let spawnedHazard = false;
    if (type === 'basic' && currentHeightMeters >= HAZARD_CONFIG.START_HEIGHT) {
      const chance =
        currentHeightMeters >= DIFFICULTY_CONFIG.ZONE_HARD_MAX
          ? HAZARD_CONFIG.SPAWN_CHANCE_HARD
          : HAZARD_CONFIG.SPAWN_CHANCE_MEDIUM;

      if (Math.random() < chance) {
        this.createSpider(platform);
        spawnedHazard = true;
      }
    }

    // Procedural Collectible Spawning:
    // If no hazard was spawned on this platform, chance to spawn an insect
    if (!spawnedHazard && Math.random() < COLLECTIBLE_CONFIG.SPAWN_CHANCE) {
      const insectType: InsectType =
        Math.random() < COLLECTIBLE_CONFIG.GOLDEN_CHANCE ? 'golden' : 'fly';

      // Float slightly above platform
      const insectY = this.highestY - Phaser.Math.Between(30, 48);
      const insectX = Phaser.Math.Clamp(
        x + Phaser.Math.Between(-15, 15),
        25,
        GAME_WIDTH - 25
      );

      this.createInsect(insectX, insectY, insectType);
    }
  }

  private determinePlatformType(heightMeters: number): PlatformType {
    const roll = Math.random();

    if (heightMeters < DIFFICULTY_CONFIG.ZONE_EASY_MAX) {
      // Zone 1 (0 - 300m): 85% Basic, 15% Small
      if (roll < 0.15) return 'small';
      return 'basic';
    } else if (heightMeters < DIFFICULTY_CONFIG.ZONE_MEDIUM_MAX) {
      // Zone 2 (300 - 800m): 55% Basic, 25% Small, 20% Moving
      if (roll < 0.20) return 'moving';
      if (roll < 0.45) return 'small';
      return 'basic';
    } else if (heightMeters < DIFFICULTY_CONFIG.ZONE_HARD_MAX) {
      // Zone 3 (800 - 1600m): 35% Basic, 25% Small, 25% Moving, 15% Crumbly
      if (roll < 0.15) return 'crumbly';
      if (roll < 0.40) return 'moving';
      if (roll < 0.65) return 'small';
      return 'basic';
    } else {
      // Zone 4 (1600m+): 25% Basic, 25% Small, 30% Moving, 20% Crumbly
      if (roll < 0.20) return 'crumbly';
      if (roll < 0.50) return 'moving';
      if (roll < 0.75) return 'small';
      return 'basic';
    }
  }

  private createPlatform(x: number, y: number, type: PlatformType): Platform {
    const platform = new Platform(this.scene, x, y, type, this.activeWorldId);
    this.platformsGroup.add(platform);
    return platform;
  }

  private createInsect(x: number, y: number, type: InsectType): Insect {
    const insect = new Insect(this.scene, x, y, type);
    this.insectsGroup.add(insect);
    return insect;
  }

  private createSpider(platform: Platform): SpiderHazard {
    const spider = new SpiderHazard(this.scene, platform);
    this.hazardsGroup.add(spider);
    return spider;
  }
}
