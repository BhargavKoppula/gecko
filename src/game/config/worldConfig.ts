export interface WorldDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  themeColor: string;
  palette: {
    wallBg: string;
    mortarLine: string;
    ambientTint: string;
    basicPlatformGradient: [string, string];
    basicPlatformTop: string;
    smallPlatformGradient: [string, string];
    smallPlatformTop: string;
    crumblyPlatformGradient: [string, string];
    crumblyPlatformTop: string;
  };
}

export const WORLDS_CONFIG: WorldDef[] = [
  {
    id: 'jungle',
    name: 'Ancient Jungle',
    tagline: 'Vines, moss & towering canopy ruins.',
    description: 'A lush ancient vertical temple smothered in emerald vines, damp mossy stone, and fluttering fireflies.',
    themeColor: '#22c55e',
    palette: {
      wallBg: '#131e17',
      mortarLine: '#1b2c22',
      ambientTint: '#2ecc71',
      basicPlatformGradient: ['#3b5240', '#1f2e23'],
      basicPlatformTop: '#48bb78',
      smallPlatformGradient: ['#284232', '#14271c'],
      smallPlatformTop: '#38bdf8',
      crumblyPlatformGradient: ['#614227', '#382211'],
      crumblyPlatformTop: '#fb923c',
    },
  },
  {
    id: 'desert',
    name: 'Sunbaked Canyon',
    tagline: 'Wind-carved cliffs & arid dunes.',
    description: 'Towering terracotta sandstone canyons radiating stored desert warmth under relentless solar brilliance.',
    themeColor: '#f97316',
    palette: {
      wallBg: '#23150d',
      mortarLine: '#3a2012',
      ambientTint: '#f97316',
      basicPlatformGradient: ['#7c3e1d', '#48210c'],
      basicPlatformTop: '#f59e0b',
      smallPlatformGradient: ['#5e2d14', '#361708'],
      smallPlatformTop: '#fde047',
      crumblyPlatformGradient: ['#8c4a1e', '#52280d'],
      crumblyPlatformTop: '#fb7185',
    },
  },
  {
    id: 'frozen_peaks',
    name: 'Glacial Spires',
    tagline: 'Permafrost & biting blizzard cliffs.',
    description: 'Sub-zero crystalline crags enveloped in dancing frost flurries and sheer ice sheets.',
    themeColor: '#38bdf8',
    palette: {
      wallBg: '#0f172a',
      mortarLine: '#1e293b',
      ambientTint: '#38bdf8',
      basicPlatformGradient: ['#1e3a5f', '#0c1e33'],
      basicPlatformTop: '#7dd3fc',
      smallPlatformGradient: ['#162c46', '#091524'],
      smallPlatformTop: '#a5f3fc',
      crumblyPlatformGradient: ['#334155', '#1e293b'],
      crumblyPlatformTop: '#94a3b8',
    },
  },
  {
    id: 'volcano',
    name: 'Magma Cavern',
    tagline: 'Smoldering obsidian & volcanic vents.',
    description: 'Black basalt pillars illuminated by molten magma rifts and ascending sparks in the caldera depths.',
    themeColor: '#ef4444',
    palette: {
      wallBg: '#1f1013',
      mortarLine: '#331319',
      ambientTint: '#ef4444',
      basicPlatformGradient: ['#4c1720', '#25080e'],
      basicPlatformTop: '#f43f5e',
      smallPlatformGradient: ['#3a0e16', '#1c0409'],
      smallPlatformTop: '#fb7185',
      crumblyPlatformGradient: ['#5f2410', '#341005'],
      crumblyPlatformTop: '#f97316',
    },
  },
  {
    id: 'rooftops',
    name: 'Cyber Rooftops',
    tagline: 'Neon spires against the midnight grid.',
    description: 'Futuristic skyscraper scaffolding bathed in electric magenta signage, rain slick, and city smog.',
    themeColor: '#c084fc',
    palette: {
      wallBg: '#111022',
      mortarLine: '#1c1b38',
      ambientTint: '#c084fc',
      basicPlatformGradient: ['#3b295e', '#1f1436'],
      basicPlatformTop: '#c084fc',
      smallPlatformGradient: ['#2e1f4d', '#170c2a'],
      smallPlatformTop: '#38bdf8',
      crumblyPlatformGradient: ['#472251', '#28112e'],
      crumblyPlatformTop: '#f43f5e',
    },
  },
  {
    id: 'cosmos',
    name: 'Astral Void',
    tagline: 'Stellar nebula & floating stardust.',
    description: 'Weightless cosmic crystal monoliths orbiting a radiant spiraling galaxy in infinite deep space.',
    themeColor: '#818cf8',
    palette: {
      wallBg: '#09081a',
      mortarLine: '#171536',
      ambientTint: '#818cf8',
      basicPlatformGradient: ['#2c2463', '#151036'],
      basicPlatformTop: '#a5b4fc',
      smallPlatformGradient: ['#211a4e', '#100b2a'],
      smallPlatformTop: '#c4b5fd',
      crumblyPlatformGradient: ['#3c1f59', '#1d0c2e'],
      crumblyPlatformTop: '#f472b6',
    },
  },
];
