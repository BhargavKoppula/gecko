export interface GeckoCharacterDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  themeColor: string;
  palette: {
    bodyColor: string;
    darkColor: string;
    bellyColor: string;
    toeColor: string;
    eyeOutlineColor: string;
  };
}

export const GECKO_CHARACTERS: GeckoCharacterDef[] = [
  {
    id: 'classic',
    name: 'Classic Gecko',
    tagline: 'The curious wall-climber.',
    description: 'The agile green explorer who started the ascent. Naturally adept at finding grip in any crack.',
    themeColor: '#22c55e',
    palette: {
      bodyColor: '#22c55e',
      darkColor: '#15803d',
      bellyColor: '#86efac',
      toeColor: '#facc15',
      eyeOutlineColor: '#14532d',
    },
  },
  {
    id: 'desert',
    name: 'Desert Gecko',
    tagline: 'Born for the heat.',
    description: 'Thrives on sun-baked sandstone walls. Sand-resistant sticky pads keep it surefooted on dry rocks.',
    themeColor: '#f97316',
    palette: {
      bodyColor: '#ea580c',
      darkColor: '#9a3412',
      bellyColor: '#fed7aa',
      toeColor: '#fde047',
      eyeOutlineColor: '#7c2d12',
    },
  },
  {
    id: 'frost',
    name: 'Frost Gecko',
    tagline: 'Cool under pressure.',
    description: 'Native to glaciated cliffs. Thermal-regulating crystalline skin prevents numbness in biting blizzards.',
    themeColor: '#38bdf8',
    palette: {
      bodyColor: '#0ea5e9',
      darkColor: '#0369a1',
      bellyColor: '#bae6fd',
      toeColor: '#e0f2fe',
      eyeOutlineColor: '#0c4a6e',
    },
  },
  {
    id: 'neon',
    name: 'Neon Gecko',
    tagline: 'Lit by the midnight glow.',
    description: 'Bred in the ultraviolet pulse of cyber-city rooftops. Emits an electric violet bioluminescence.',
    themeColor: '#a855f7',
    palette: {
      bodyColor: '#9333ea',
      darkColor: '#6b21a8',
      bellyColor: '#e9d5ff',
      toeColor: '#22d3ee',
      eyeOutlineColor: '#581c87',
    },
  },
  {
    id: 'golden',
    name: 'Golden Gecko',
    tagline: 'The gilded ascender.',
    description: 'Bathed in rare auric minerals after hundreds of perilous climbs. Shimmers like treasure on the wall.',
    themeColor: '#eab308',
    palette: {
      bodyColor: '#eab308',
      darkColor: '#a16207',
      bellyColor: '#fef08a',
      toeColor: '#ffffff',
      eyeOutlineColor: '#713f12',
    },
  },
  {
    id: 'shadow',
    name: 'Shadow Gecko',
    tagline: 'Silent as a ghost.',
    description: 'Emerged from the deep abyssal heights. Cloaked in dark charcoal with hypnotic crimson eyes.',
    themeColor: '#64748b',
    palette: {
      bodyColor: '#334155',
      darkColor: '#0f172a',
      bellyColor: '#64748b',
      toeColor: '#f43f5e',
      eyeOutlineColor: '#020617',
    },
  },
];
