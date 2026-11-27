export interface CreatureDef {
  id: string;
  name: string;
  emoji: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary';
  rarityColor: string;
  description: string;
  hint: string; // how to discover it
}

export const CREATURES: CreatureDef[] = [
  {
    id: 'fly',
    name: 'Bluebottle Fly',
    emoji: '🪰',
    rarity: 'Common',
    rarityColor: '#94a3b8',
    description: 'A shimmering metallic blue fly that hovers near mossy crevices. The most plentiful prey for a hungry gecko on the ascent.',
    hint: 'Collected automatically during gameplay.',
  },
  {
    id: 'golden_firefly',
    name: 'Golden Firefly',
    emoji: '✨',
    rarity: 'Rare',
    rarityColor: '#f59e0b',
    description: 'A bioluminescent firefly radiating warm golden light. Only emerges in the highest reaches — catch it before the glow fades.',
    hint: 'Catch your first golden insect during a run.',
  },
  {
    id: 'butterfly',
    name: 'Moonwing Butterfly',
    emoji: '🦋',
    rarity: 'Uncommon',
    rarityColor: '#38bdf8',
    description: 'A pale butterfly with iridescent silver wings that reflect the moon. Drifts peacefully through the canopy at dusk.',
    hint: 'Coming in a future update.',
  },
  {
    id: 'moth',
    name: 'Velvet Moth',
    emoji: '🦗',
    rarity: 'Uncommon',
    rarityColor: '#a78bfa',
    description: 'A dusty nocturnal moth drawn to artificial light. Its wing patterns form hypnotic spirals that confuse predators.',
    hint: 'Coming in a future update.',
  },
  {
    id: 'beetle',
    name: 'Scarlet Beetle',
    emoji: '🐞',
    rarity: 'Rare',
    rarityColor: '#f43f5e',
    description: 'A scarlet-shelled rhinoceros beetle with powerful mandibles. Found clinging to crumbling stone columns near volcanic heat.',
    hint: 'Coming in a future update.',
  },
  {
    id: 'dragonfly',
    name: 'Crystal Dragonfly',
    emoji: '🐉',
    rarity: 'Legendary',
    rarityColor: '#c084fc',
    description: 'A dragonfly whose transparent wings refract light into full spectrums. Said to only appear when the gecko reaches truly legendary heights.',
    hint: 'Reach 5,000m in a single run.',
  },
];
