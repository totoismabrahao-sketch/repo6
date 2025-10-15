const CARDS_STORAGE_KEY = 'userCards';
const DISCOVERED_CARDS_KEY = 'discoveredCards';

export const getUserCards = () => {
  try {
    const cards = localStorage.getItem(CARDS_STORAGE_KEY);
    return cards ? JSON.parse(cards) : [];
  } catch (error) {
    console.error('Error loading cards:', error);
    return [];
  }
};

export const addCard = (card) => {
  try {
    const cards = getUserCards();
    const newCard = {
      ...card,
      obtainedAt: new Date().toISOString(),
      instanceId: `${card.id}_${Date.now()}_${Math.random()}`
    };
    cards.push(newCard);
    saveCards(cards);
    
    // Marcar carta como descoberta
    markCardAsDiscovered(card.id);
    
    return newCard;
  } catch (error) {
    console.error('Error adding card:', error);
    return null;
  }
};

export const useCard = (instanceId) => {
  try {
    const cards = getUserCards();
    const cardIndex = cards.findIndex(c => c.instanceId === instanceId);
    if (cardIndex === -1) return null;
    
    const usedCard = cards[cardIndex];
    cards.splice(cardIndex, 1);
    saveCards(cards);
    return usedCard;
  } catch (error) {
    console.error('Error using card:', error);
    return null;
  }
};

export const saveCards = (cards) => {
  try {
    localStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Error saving cards:', error);
  }
};

export const loadCards = () => {
  return getUserCards();
};

export const getCardDefinitions = () => [
  {
    id: 'dark_merchant',
    name: 'O Mercador Sombrio',
    description: 'Troca metade dos teus pontos por 2 itens lendários',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Ghost',
    effect: 'trade_points_legendary'
  },
  {
    id: 'phoenix',
    name: 'A Fênix',
    description: 'Revive a sequência se ela tiver sido quebrada nas últimas 48h',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Bird',
    effect: 'revive_streak'
  },
  {
    id: 'dawn_herald',
    name: 'O Arauto da Aurora',
    description: 'Se completar 3 metas diárias no mesmo dia, ganha um bônus fixo de 100 XP',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'CloudSun',
    effect: 'daily_goals_bonus'
  },
  {
    id: 'twilight_witch',
    name: 'A Feiticeira do Crepúsculo',
    description: 'Converte o XP atual em pontos (100 XP = 50 pts)',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'Wand2',
    effect: 'convert_xp_to_points'
  },
  {
    id: 'serpent',
    name: 'A Serpente',
    description: 'Dobra os pontos de uma meta diária, mas se não completar em 24h, perde o dobro',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Waves',
    effect: 'double_or_nothing'
  },
  {
    id: 'broken_clock',
    name: 'O Relógio Quebrado',
    description: 'Dobra o prazo de todas as metas diárias',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'AlarmClock',
    effect: 'double_time'
  },
  {
    id: 'druid',
    name: 'O Druida',
    description: 'Cria uma meta verde (2 dias de prazo, editável)',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Trees',
    effect: 'create_green_goal'
  },
  {
    id: 'king',
    name: 'O Rei',
    description: 'Selecione uma meta diária para aumentar severamente os pontos (3x)',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Crown',
    effect: 'king_boost'
  },
  {
    id: 'jester',
    name: 'O Bobo da Corte',
    description: 'Pode te dar 40 pts ou -40 pts (75% chance positivo)',
    rarity: 'Encantado',
    rarityColor: '#00ff41',
    icon: 'Drama',
    effect: 'random_points'
  },
  {
    id: 'sage',
    name: 'O Sábio',
    description: 'Aumenta a quantidade de XP de 2 metas diárias (+50% XP)',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'BookOpen',
    effect: 'boost_xp'
  },
  {
    id: 'flame',
    name: 'A Chama',
    description: 'Aumenta a sequência atual em 1',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'Flame',
    effect: 'increase_streak'
  },
  {
    id: 'guardian',
    name: 'O Guardião',
    description: 'Dá uma proteção de sequência (próxima quebra não reseta)',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'ShieldCheck',
    effect: 'streak_protection'
  },
  {
    id: 'moon_knight',
    name: 'O Cavaleiro da Lua',
    description: 'Se o site estiver no modo escuro +20 pts; se no claro -20 pts',
    rarity: 'Encantado',
    rarityColor: '#00ff41',
    icon: 'Moon',
    effect: 'theme_points'
  },
  {
    id: 'the_frozen',
    name: 'O Gélido',
    description: 'Congela os prazos de todas as metas diárias por 24h',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Snowflake',
    effect: 'freeze_deadlines'
  },
  {
    id: 'shadow_flame',
    name: 'A Chama Sombria',
    description: 'Meta escolhida ganha +100 pts, mas se não completar perde toda a sequência',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Skull',
    effect: 'shadow_flame_boost'
  },
  {
    id: 'black_hole',
    name: 'O Buraco Negro',
    description: 'Cria meta sombria (2 dias). Se não completar ou deletar: -100 XP e -100 pts',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Circle',
    effect: 'create_shadow_goal'
  },
  {
    id: 'the_arcane',
    name: 'O Arcano',
    description: 'Boost misterioso em uma meta diária (quantidade de pts oculta)',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'Sparkles',
    effect: 'arcane_boost'
  },
  {
    id: 'the_queen',
    name: 'A Rainha',
    description: 'Boost de +50 pts e +100 XP para a meta semanal escolhida',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Gem',
    effect: 'queen_boost'
  },
  {
    id: 'chronomancer',
    name: 'O Cronomante',
    description: 'Reganha a recompensa da última meta concluída (diária, semanal ou especial)',
    rarity: 'Temporal',
    rarityColor: '#ff006e',
    icon: 'Clock',
    effect: 'regain_last_reward'
  },
  {
    id: 'golden_serpent',
    name: 'A Serpente Dourada',
    description: 'Transforma uma meta aleatória em meta "Dourada", dobrando pontos e XP, mas prazo reduzido para 12h',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Coins',
    effect: 'create_golden_goal'
  },
  {
    id: 'the_echo',
    name: 'O Eco',
    description: 'Repete automaticamente a última meta completada com efeito reduzido (metade dos pontos)',
    rarity: 'Temporal',
    rarityColor: '#ff006e',
    icon: 'Repeat',
    effect: 'repeat_last_goal'
  },
  {
    id: 'dawn_light',
    name: 'A Luz do Amanhecer',
    description: 'Concluindo a meta do slot de afinidade, ganha XP bônus para todas as metas do dia',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Sunrise',
    effect: 'affinity_bonus'
  },
  {
    id: 'the_outsider',
    name: 'O Forasteiro',
    description: 'Cria uma meta surpresa do dia que vale pontos e XP extras, depende de completar outra meta primeiro',
    rarity: 'Temporal',
    rarityColor: '#ff006e',
    icon: 'User',
    effect: 'create_surprise_goal'
  },
  {
    id: 'the_thorn',
    name: 'O Espinho',
    description: 'A meta selecionada com prazo excedido dá 20% dos pontos e XP',
    rarity: 'Encantado',
    rarityColor: '#00ff41',
    icon: 'Zap',
    effect: 'thorn_expired_goal'
  },
  {
    id: 'the_devourer',
    name: 'O Devorador',
    description: 'Devora 25%-75% dos pontos em troca de XP',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Wind',
    effect: 'devour_points'
  },
  {
    id: 'the_golem',
    name: 'O Golem',
    description: 'Se a sequência estiver protegida, ganha 100-150 pts',
    rarity: 'Místico',
    rarityColor: '#00e5ff',
    icon: 'Hexagon',
    effect: 'golem_protected_bonus'
  },
  {
    id: 'the_abyss',
    name: 'O Abismo',
    description: 'Destrói um item do inventário em troca de XP',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Trash2',
    effect: 'abyss_destroy_item'
  },
  {
    id: 'the_eclipse',
    name: 'O Eclipse',
    description: 'Marcos completos × 100 = XP ganho',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Eclipse',
    effect: 'eclipse_achievements'
  },
  {
    id: 'the_merchant',
    name: 'O Mercador',
    description: 'Renova os itens da loja instantaneamente',
    rarity: 'Encantado',
    rarityColor: '#00ff41',
    icon: 'ShoppingBag',
    effect: 'refresh_shop'
  },
  {
    id: 'the_crimson',
    name: 'O Carmesim',
    description: 'Aumenta 60% as recompensas de duas metas e cria ligação de sangue (se uma completar, a outra também)',
    rarity: 'Divino',
    rarityColor: '#ff1744',
    icon: 'Heart',
    effect: 'crimson_blood_link'
  },
  {
    id: 'the_collector',
    name: 'O Colecionador',
    description: 'Para cada item no inventário, ganha 100 XP',
    rarity: 'Celestial',
    rarityColor: '#8b00ff',
    icon: 'Archive',
    effect: 'collector_inventory_xp'
  }
];

export const getRandomCards = (count = 3) => {
  const definitions = getCardDefinitions();
  const cards = [];
  
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * definitions.length);
    cards.push({ ...definitions[randomIndex] });
  }
  
  return cards;
};

export const getRandomCardByRarity = () => {
  const definitions = getCardDefinitions();
  const rand = Math.random();
  
  let filteredCards;
  if (rand < 0.03) {
    filteredCards = definitions.filter(c => c.rarity === 'Temporal');
  } else if (rand < 0.08) {
    filteredCards = definitions.filter(c => c.rarity === 'Divino');
  } else if (rand < 0.23) {
    filteredCards = definitions.filter(c => c.rarity === 'Celestial');
  } else if (rand < 0.55) {
    filteredCards = definitions.filter(c => c.rarity === 'Místico');
  } else {
    filteredCards = definitions.filter(c => c.rarity === 'Encantado');
  }
  
  if (filteredCards.length === 0) filteredCards = definitions;
  
  const randomIndex = Math.floor(Math.random() * filteredCards.length);
  return { ...filteredCards[randomIndex] };
};

export const getDiscoveredCards = () => {
  try {
    const discovered = localStorage.getItem(DISCOVERED_CARDS_KEY);
    return discovered ? JSON.parse(discovered) : [];
  } catch (error) {
    console.error('Error loading discovered cards:', error);
    return [];
  }
};

export const markCardAsDiscovered = (cardId) => {
  try {
    const discovered = getDiscoveredCards();
    if (!discovered.includes(cardId)) {
      discovered.push(cardId);
      localStorage.setItem(DISCOVERED_CARDS_KEY, JSON.stringify(discovered));
    }
  } catch (error) {
    console.error('Error marking card as discovered:', error);
  }
};
