import { PlayerSave, DEFAULT_PLAYER_SAVE, CURRENT_SAVE_VERSION } from './playerSave';

const PLAYER_SAVE_KEY = 'gecko_player_save';
const LEGACY_STATS_KEY = 'gecko_game_stats';
const LEGACY_SOUND_KEY = 'gecko_sound_muted';

export interface LegacyGameStats {
  highScore: number;
  maxHeight: number;
  gamesPlayed: number;
}

/**
 * Reads data from chrome.storage.local with automatic fallback to localStorage
 */
const readRawStorage = async (key: string): Promise<any> => {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      const res = await chrome.storage.local.get([key]);
      if (res && res[key] !== undefined) {
        return res[key];
      }
    }
  } catch (e) {
    console.warn(`chrome.storage.local read failed for ${key}, falling back to localStorage`, e);
  }

  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn(`localStorage read failed for ${key}`, e);
  }

  return null;
};

/**
 * Writes data to chrome.storage.local and synchronizes with localStorage
 */
const writeRawStorage = async (key: string, value: any): Promise<void> => {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      await chrome.storage.local.set({ [key]: value });
    }
  } catch (e) {
    console.warn(`chrome.storage.local write failed for ${key}`, e);
  }

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`localStorage write failed for ${key}`, e);
  }
};

/**
 * Migrates legacy data safely to the new unified PlayerSave model
 */
export const loadPlayerSave = async (): Promise<PlayerSave> => {
  // 1. Check for modern PlayerSave
  const existingSave = await readRawStorage(PLAYER_SAVE_KEY);

  if (existingSave && typeof existingSave === 'object') {
    // Validate and merge default fields in case new fields were added
    return mergeWithDefaults(existingSave);
  }

  // 2. Migration from Version 1 (legacy 'gecko_game_stats')
  const legacyStats: LegacyGameStats | null = await readRawStorage(LEGACY_STATS_KEY);
  let soundMuted = false;
  try {
    const soundRaw = localStorage.getItem(LEGACY_SOUND_KEY);
    if (soundRaw !== null) {
      soundMuted = soundRaw === 'true';
    }
  } catch {}

  const migratedSave: PlayerSave = JSON.parse(JSON.stringify(DEFAULT_PLAYER_SAVE));

  if (legacyStats) {
    console.log('Migrating legacy Gecko save data:', legacyStats);
    migratedSave.stats.highScore = Number(legacyStats.highScore) || 0;
    migratedSave.stats.bestHeight = Number(legacyStats.maxHeight) || 0;
    migratedSave.stats.totalRuns = Number(legacyStats.gamesPlayed) || 0;
    migratedSave.stats.totalHeight = (migratedSave.stats.totalRuns * migratedSave.stats.bestHeight) / 2;
  }

  migratedSave.settings.soundMuted = soundMuted;
  migratedSave.version = CURRENT_SAVE_VERSION;

  // Persist migrated save immediately
  await writeRawStorage(PLAYER_SAVE_KEY, migratedSave);
  return migratedSave;
};

export const savePlayerSave = async (save: PlayerSave): Promise<void> => {
  save.version = CURRENT_SAVE_VERSION;
  // Bound history to 20 items to prevent storage bloat
  if (save.history && save.history.length > 20) {
    save.history = save.history.slice(-20);
  }
  await writeRawStorage(PLAYER_SAVE_KEY, save);

  // Backwards compatibility mirror for legacy systems
  const legacyMirror: LegacyGameStats = {
    highScore: save.stats.highScore,
    maxHeight: save.stats.bestHeight,
    gamesPlayed: save.stats.totalRuns,
  };
  await writeRawStorage(LEGACY_STATS_KEY, legacyMirror);
};

function mergeWithDefaults(partial: any): PlayerSave {
  const merged: PlayerSave = JSON.parse(JSON.stringify(DEFAULT_PLAYER_SAVE));

  if (partial.stats) {
    merged.stats = { ...merged.stats, ...partial.stats };
  }
  if (partial.selected) {
    merged.selected = { ...merged.selected, ...partial.selected };
  }
  if (partial.unlocked) {
    merged.unlocked = {
      geckoIds: Array.from(new Set([...merged.unlocked.geckoIds, ...(partial.unlocked.geckoIds || [])])),
      worldIds: Array.from(new Set([...merged.unlocked.worldIds, ...(partial.unlocked.worldIds || [])])),
      achievementIds: Array.from(new Set([...merged.unlocked.achievementIds, ...(partial.unlocked.achievementIds || [])])),
    };
  }
  if (partial.discoveries) {
    merged.discoveries = {
      creatureIds: Array.from(new Set([...merged.discoveries.creatureIds, ...(partial.discoveries.creatureIds || [])])),
      worldIdsPlayed: Array.from(new Set([...merged.discoveries.worldIdsPlayed, ...(partial.discoveries.worldIdsPlayed || [])])),
    };
  }
  if (partial.daily) {
    merged.daily = { ...merged.daily, ...partial.daily };
  }
  if (Array.isArray(partial.history)) {
    merged.history = partial.history.slice(-20);
  }
  if (partial.settings) {
    merged.settings = { ...merged.settings, ...partial.settings };
  }

  merged.version = CURRENT_SAVE_VERSION;
  return merged;
}

// Deprecated export for backwards compatibility
export interface GameStats {
  highScore: number;
  maxHeight: number;
  gamesPlayed: number;
}
export const getStats = async (): Promise<GameStats> => {
  const save = await loadPlayerSave();
  return {
    highScore: save.stats.highScore,
    maxHeight: save.stats.bestHeight,
    gamesPlayed: save.stats.totalRuns,
  };
};
export const saveStats = async (stats: GameStats): Promise<void> => {
  const save = await loadPlayerSave();
  save.stats.highScore = Math.max(save.stats.highScore, stats.highScore);
  save.stats.bestHeight = Math.max(save.stats.bestHeight, stats.maxHeight);
  save.stats.totalRuns = stats.gamesPlayed;
  await savePlayerSave(save);
};
