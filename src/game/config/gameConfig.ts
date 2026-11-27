export const GAME_WIDTH = 380;
export const GAME_HEIGHT = 640;

export const PHYSICS_CONFIG = {
  // Balanced gravity & vertical jump feel
  GRAVITY_Y: 1200,
  MOVE_SPEED: 280,
  ACCELERATION: 2200,
  DRAG_X: 1600,
  JUMP_VELOCITY: -560,
  MAX_FALL_SPEED: 700,
  // Jump feel buffers
  COYOTE_TIME: 120, // ms
  JUMP_BUFFER: 140, // ms
};

export const PLATFORM_CONFIG = {
  MIN_Y_DISTANCE: 75,
  MAX_Y_DISTANCE: 125,
  BUFFER_ABOVE_SCREEN: 650,
  INITIAL_PLATFORM_COUNT: 12,

  // Standard dimensions
  BASIC_WIDTH: 84,
  SMALL_WIDTH: 52,
  HEIGHT: 18,

  // Moving platforms
  MOVING_SPEED_MIN: 70,
  MOVING_SPEED_MAX: 120,

  // Crumbly/temporary platform timing
  CRUMBLE_DELAY_MS: 380,
  CRUMBLE_FADE_MS: 220,
};

// Procedural difficulty progression thresholds based on climb height (meters)
export const DIFFICULTY_CONFIG = {
  ZONE_EASY_MAX: 300,       // 0 - 300m: Safe zone (no hazards, basic platforms)
  ZONE_MEDIUM_MAX: 800,     // 300 - 800m: Moving platforms, small platforms, few spiders
  ZONE_HARD_MAX: 1600,      // 800 - 1600m: Crumbly platforms, higher spider frequency
  // 1600m+: Masters territory, high mix of crumbly, moving, and hazards
};

export const COLLECTIBLE_CONFIG = {
  SPAWN_CHANCE: 0.45,       // 45% of platforms spawn an insect above them
  GOLDEN_CHANCE: 0.18,      // 18% of spawned insects are golden fireflies
  FLY_BASE_POINTS: 100,
  GOLDEN_BASE_POINTS: 250,
  COMBO_TIMEOUT_MS: 2800,   // Combo resets if next insect isn't caught in 2.8s
  MAX_COMBO_MULTIPLIER: 5,  // x1 to x5 max
};

export const HAZARD_CONFIG = {
  SPIDER_SPEED: 45,
  START_HEIGHT: 350,        // Spiders begin appearing after 350 meters
  SPAWN_CHANCE_MEDIUM: 0.22,// 22% of basic platforms in medium zone
  SPAWN_CHANCE_HARD: 0.35,  // 35% of basic platforms in hard zone
};
