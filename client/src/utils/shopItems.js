const materials = ['Topázio', 'Ferro', 'Diamante', 'Esmeralda', 'Rubi', 'Safira', 'Ouro', 'Prata', 'Bronze', 'Platina', 'Ametista', 'Quartzo', 'Jade'];
const items = [
  { name: 'Bastão', icon: 'Wand2' },
  { name: 'Copo', icon: 'Wine' },
  { name: 'Pulseira', icon: 'Watch' },
  { name: 'Tênis', icon: 'Footprints' },
  { name: 'Espada', icon: 'Sword' },
  { name: 'Escudo', icon: 'Shield' },
  { name: 'Colar', icon: 'Gem' },
  { name: 'Anel', icon: 'Circle' },
  { name: 'Capacete', icon: 'Crown' },
  { name: 'Armadura', icon: 'ShieldCheck' },
  { name: 'Bota', icon: 'Footprints' },
  { name: 'Luva', icon: 'Hand' },
  { name: 'Cajado', icon: 'Wand' },
  { name: 'Arco', icon: 'Target' },
  { name: 'Machado', icon: 'Axe' }
];
const rarities = [
  { name: 'Comum', multiplier: 1, color: '#94a3b8' },
  { name: 'Incomum', multiplier: 1.5, color: '#10b981' },
  { name: 'Raro', multiplier: 2, color: '#3b82f6' },
  { name: 'Épico', multiplier: 3, color: '#a855f7' },
  { name: 'Lendário', multiplier: 5, color: '#f59e0b' }
];

export function generateDailyItems() {
  const dailyItems = [];
  const numItems = Math.floor(Math.random() * 3) + 4;
  const usedRarities = new Set();

  const createItem = (forceRarity = null) => {
    const material = materials[Math.floor(Math.random() * materials.length)];
    const item = items[Math.floor(Math.random() * items.length)];
    const rarity = forceRarity || rarities[Math.floor(Math.random() * rarities.length)];
    const basePrice = Math.floor(Math.random() * 40) + 20;
    const price = Math.floor(basePrice * rarity.multiplier);
    const stock = Math.floor(Math.random() * 3) + 1;

    usedRarities.add(rarity.name);

    return {
      id: Date.now() + Math.random(),
      name: `${item.name} de ${material}`,
      icon: item.icon,
      price,
      rarity: rarity.name,
      rarityColor: rarity.color,
      stock,
      description: `Um(a) ${item.name.toLowerCase()} feito(a) de ${material.toLowerCase()} de qualidade ${rarity.name.toLowerCase()}.`
    };
  };

  // Garantir pelo menos 3 raridades diferentes
  dailyItems.push(createItem(rarities[0])); // Comum
  dailyItems.push(createItem(rarities[2])); // Raro
  dailyItems.push(createItem(rarities[3])); // Épico

  // Preencher o resto aleatoriamente
  for (let i = 3; i < numItems; i++) {
    dailyItems.push(createItem());
  }

  return dailyItems.sort((a, b) => a.price - b.price);
}
