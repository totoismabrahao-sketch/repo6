import { generateDailyItems } from './shopItems';

export const executeCardEffect = (card, gameState, callbacks) => {
  const {
    points,
    xp,
    level,
    currentStreak,
    lastActivityDate,
    dailyGoals,
    inventory,
    theme,
    streakProtection
  } = gameState;

  const {
    setPoints,
    setXP,
    setCurrentStreak,
    setLastActivityDate,
    setInventory,
    setDailyGoals,
    setStreakProtection,
    showNotification,
    setMaxStreak,
    maxStreak
  } = callbacks;

  switch (card.effect) {
    case 'trade_points_legendary': {
      const halfPoints = Math.floor(points / 2);
      if (halfPoints < 50) {
        showNotification('❌ Você precisa de pelo menos 100 pontos para usar esta carta!');
        return false;
      }

      const allPossibleLegendaryItems = [];
      for (let i = 0; i < 50; i++) {
        const items = generateDailyItems().filter(item => item.rarity === 'Lendário');
        allPossibleLegendaryItems.push(...items);
      }
      
      if (allPossibleLegendaryItems.length < 2) {
        showNotification('❌ Erro ao gerar itens lendários! Tente novamente.');
        return false;
      }
      
      const randomLegendary1 = allPossibleLegendaryItems[Math.floor(Math.random() * allPossibleLegendaryItems.length)];
      const randomLegendary2 = allPossibleLegendaryItems[Math.floor(Math.random() * allPossibleLegendaryItems.length)];
      const newInventory = [
        ...inventory, 
        { ...randomLegendary1, purchasedAt: new Date().toISOString() },
        { ...randomLegendary2, purchasedAt: new Date().toISOString() }
      ];
      
      setPoints(points - halfPoints);
      setInventory(newInventory);
      showNotification(`✨ O Mercador Sombrio trocou ${halfPoints} pts por 2 itens lendários!`);
      return true;
    }

    case 'revive_streak': {
      const now = new Date();
      const last = new Date(lastActivityDate);
      const hoursDiff = (now - last) / (1000 * 60 * 60);
      
      if (hoursDiff <= 48 && currentStreak === 0) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        setLastActivityDate(yesterday.toDateString());
        setCurrentStreak(1);
        showNotification('🔥 A Fênix reviveu sua sequência!');
        return true;
      } else if (currentStreak > 0) {
        showNotification('❌ Sua sequência já está ativa!');
        return false;
      } else {
        showNotification('❌ Já se passaram mais de 48h desde a última atividade!');
        return false;
      }
    }

    case 'daily_goals_bonus': {
      const today = new Date().toDateString();
      const completedToday = dailyGoals.filter(g => 
        g.completed && new Date(g.createdAt).toDateString() === today
      ).length;

      if (completedToday >= 3) {
        const currentXP = xp;
        setXP(currentXP + 100);
        showNotification('🌅 O Arauto da Aurora concedeu 100 XP de bônus!');
        return true;
      } else {
        showNotification(`❌ Você precisa completar 3 metas hoje! (${completedToday}/3 completas)`);
        return false;
      }
    }

    case 'convert_xp_to_points': {
      if (xp < 100) {
        showNotification('❌ Você precisa de pelo menos 100 XP para usar esta carta!');
        return false;
      }

      const pointsGained = Math.floor(xp / 2);
      setXP(0);
      setPoints(points + pointsGained);
      showNotification(`🌙 A Feiticeira converteu ${xp} XP em ${pointsGained} pontos!`);
      return true;
    }

    case 'double_or_nothing': {
      showNotification('🐍 A Serpente aguarda... Selecione uma meta diária para ativar o efeito!');
      return 'select_goal';
    }

    case 'double_time': {
      const activeDaily = dailyGoals.filter(g => !g.completed);
      if (activeDaily.length === 0) {
        showNotification('❌ Não há metas diárias ativas!');
        return false;
      }

      const updatedGoals = dailyGoals.map(g => {
        if (!g.completed) {
          return { ...g, timeBonus: (g.timeBonus || 0) + 24 };
        }
        return g;
      });

      setDailyGoals(updatedGoals);
      showNotification('⏰ O Relógio Quebrado dobrou o prazo de todas as metas diárias!');
      return true;
    }

    case 'create_green_goal': {
      showNotification('🌿 O Druida aguarda... Crie uma meta especial verde!');
      return 'create_green_goal';
    }

    case 'king_boost': {
      showNotification('👑 O Rei aguarda... Selecione uma meta diária para triplicar a recompensa!');
      return 'select_goal';
    }

    case 'random_points': {
      const isPositive = Math.random() < 0.75;
      const pointChange = isPositive ? 40 : -40;
      const newPoints = Math.max(0, points + pointChange);
      
      setPoints(newPoints);
      if (isPositive) {
        showNotification('🎭 O Bobo da Corte te presenteou com 40 pontos!');
      } else {
        showNotification('🎭 O Bobo da Corte roubou 40 pontos!');
      }
      return true;
    }

    case 'boost_xp': {
      showNotification('📚 O Sábio aguarda... Selecione 2 metas diárias para aumentar o XP!');
      return 'select_goals_xp';
    }

    case 'increase_streak': {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
      }
      showNotification('🔥 A Chama aumentou sua sequência em 1 dia!');
      return true;
    }

    case 'streak_protection': {
      if (streakProtection) {
        showNotification('❌ Você já possui proteção de sequência ativa!');
        return false;
      }
      setStreakProtection(true);
      showNotification('🛡️ O Guardião ativou a proteção de sequência!');
      return true;
    }

    case 'theme_points': {
      const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      const pointChange = isDark ? 20 : -20;
      const newPoints = Math.max(0, points + pointChange);
      
      setPoints(newPoints);
      if (isDark) {
        showNotification('🌙 O Cavaleiro da Lua te presenteou com 20 pontos!');
      } else {
        showNotification('☀️ O Cavaleiro da Lua roubou 20 pontos!');
      }
      return true;
    }

    case 'regain_last_reward': {
      const lastCompletedGoal = JSON.parse(localStorage.getItem('lastCompletedGoal') || 'null');
      if (!lastCompletedGoal) {
        showNotification('❌ Nenhuma meta completada recentemente!');
        return false;
      }
      setPoints(points + lastCompletedGoal.points);
      setXP(xp + lastCompletedGoal.xp);
      showNotification(`⏰ O Cronomante recuperou +${lastCompletedGoal.points} pts e +${lastCompletedGoal.xp} XP!`);
      return true;
    }

    case 'create_golden_goal': {
      const activeDailyGoals = dailyGoals.filter(g => !g.completed);
      if (activeDailyGoals.length === 0) {
        showNotification('❌ Não há metas diárias ativas!');
        return false;
      }
      const randomGoal = activeDailyGoals[Math.floor(Math.random() * activeDailyGoals.length)];
      const updatedGoal = {
        ...randomGoal,
        golden: true,
        boostedPoints: randomGoal.points * 2,
        bonusXP: 50,
        timeBonus: -12
      };
      setDailyGoals(dailyGoals.map(g => g.id === randomGoal.id ? updatedGoal : g));
      showNotification(`🐍✨ A Serpente Dourada transformou "${randomGoal.text}" em meta Dourada! Prazo: 12h!`);
      return true;
    }

    case 'repeat_last_goal': {
      const lastCompletedGoal = JSON.parse(localStorage.getItem('lastCompletedGoalFull') || 'null');
      if (!lastCompletedGoal) {
        showNotification('❌ Nenhuma meta completada recentemente!');
        return false;
      }
      const newGoal = {
        id: Date.now(),
        text: `${lastCompletedGoal.text} (Eco)`,
        completed: false,
        points: Math.floor(lastCompletedGoal.points / 2),
        type: 'daily',
        createdAt: new Date().toISOString(),
        echoGoal: true
      };
      setDailyGoals([...dailyGoals, newGoal]);
      showNotification(`🔁 O Eco repetiu a meta "${lastCompletedGoal.text}" com metade dos pontos!`);
      return true;
    }

    case 'protect_all_goals': {
      const updatedGoals = dailyGoals.map(g => ({ ...g, etherealProtection: true }));
      setDailyGoals(updatedGoals);
      showNotification('🛡️✨ O Guardião Etéreo protegeu todas as metas do dia!');
      return true;
    }

    case 'shuffle_buffs': {
      const goalsWithBuffs = dailyGoals.filter(g => g.boostedPoints || g.timeBonus || g.sageBoost);
      if (goalsWithBuffs.length === 0) {
        showNotification('❌ Nenhuma meta com buffs para embaralhar!');
        return false;
      }
      const activeGoals = dailyGoals.filter(g => !g.completed);
      if (activeGoals.length < 2) {
        showNotification('❌ Precisa de pelo menos 2 metas ativas!');
        return false;
      }
      const buffs = goalsWithBuffs.map(g => ({
        boostedPoints: g.boostedPoints,
        timeBonus: g.timeBonus,
        sageBoost: g.sageBoost,
        usedItem: g.usedItem
      }));
      const shuffledBuffs = buffs.sort(() => Math.random() - 0.5);
      const updatedGoals = dailyGoals.map(g => {
        const buffIndex = goalsWithBuffs.findIndex(bg => bg.id === g.id);
        if (buffIndex !== -1 && shuffledBuffs[buffIndex]) {
          return { ...g, ...shuffledBuffs[buffIndex] };
        }
        return g;
      });
      setDailyGoals(updatedGoals);
      showNotification('🌀 O Caos embaralhou todos os buffs ativos!');
      return true;
    }

    case 'affinity_bonus': {
      const updatedGoals = dailyGoals.map(g => {
        if (!g.completed) {
          return { ...g, dawnLightBoost: true, bonusXP: (g.bonusXP || 0) + 30 };
        }
        return g;
      });
      setDailyGoals(updatedGoals);
      showNotification('🌅 A Luz do Amanhecer concedeu +30 XP de bônus para todas as metas diárias!');
      return true;
    }

    case 'create_surprise_goal': {
      const newGoal = {
        id: Date.now(),
        text: 'Meta Surpresa - Complete outra meta primeiro!',
        completed: false,
        points: 200,
        type: 'special',
        createdAt: new Date().toISOString(),
        surpriseGoal: true,
        locked: true
      };
      showNotification('O Forasteiro criou uma meta surpresa! Complete outra meta para desbloqueá-la!');
      return 'create_surprise_goal';
    }

    case 'thorn_expired_goal': {
      showNotification('⚡ O Espinho aguarda... Selecione uma meta para aplicar o efeito!');
      return 'select_goal';
    }

    case 'devour_points': {
      const percentage = Math.floor(Math.random() * 51) + 25;
      const pointsDevoured = Math.floor(points * (percentage / 100));
      const xpGained = pointsDevoured * 3;
      
      if (points < 100) {
        showNotification('❌ Você precisa de pelo menos 100 pontos!');
        return false;
      }

      setPoints(points - pointsDevoured);
      setXP(xp + xpGained);
      showNotification(`💀 O Devorador consumiu ${pointsDevoured} pts (${percentage}%) e concedeu ${xpGained} XP!`);
      return true;
    }

    case 'golem_protected_bonus': {
      if (!streakProtection) {
        showNotification('❌ Sua sequência precisa estar protegida!');
        return false;
      }

      const bonusPoints = Math.floor(Math.random() * 51) + 100;
      setPoints(points + bonusPoints);
      showNotification(`🗿 O Golem concedeu ${bonusPoints} pts pela sequência protegida!`);
      return true;
    }

    case 'abyss_destroy_item': {
      if (inventory.length === 0) {
        showNotification('❌ Você não tem itens no inventário!');
        return false;
      }

      const randomIndex = Math.floor(Math.random() * inventory.length);
      const destroyedItem = inventory[randomIndex];
      const newInventory = inventory.filter((_, index) => index !== randomIndex);
      
      const rarityXP = {
        'Comum': 50,
        'Incomum': 100,
        'Raro': 200,
        'Épico': 400,
        'Lendário': 800
      };
      
      const xpGained = rarityXP[destroyedItem.rarity] || 50;
      
      setInventory(newInventory);
      setXP(xp + xpGained);
      showNotification(`🌀 O Abismo destruiu ${destroyedItem.name} e concedeu ${xpGained} XP!`);
      return true;
    }

    case 'eclipse_achievements': {
      const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');
      const completedAchievements = achievements.length;
      
      if (completedAchievements === 0) {
        showNotification('❌ Você não tem marcos completos!');
        return false;
      }

      const xpGained = completedAchievements * 100;
      setXP(xp + xpGained);
      showNotification(`🌑 O Eclipse concedeu ${xpGained} XP (${completedAchievements} marcos × 100)!`);
      return true;
    }

    case 'freeze_deadlines': {
      const updatedGoals = dailyGoals.map(g => {
        if (!g.completed) {
          return { ...g, frozenDeadline: true, frozenUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() };
        }
        return g;
      });
      setDailyGoals(updatedGoals);
      showNotification('❄️ O Gélido congelou os prazos de todas as metas diárias por 24h!');
      return true;
    }

    case 'shadow_flame_boost': {
      showNotification('💀🔥 A Chama Sombria aguarda... Selecione uma meta para aplicar o poder sombrio!');
      return 'select_goal';
    }

    case 'refresh_shop': {
      const newItems = generateDailyItems();
      callbacks.setShopItems(newItems);
      showNotification('🛒 O Mercador renovou todos os itens da loja!');
      return true;
    }

    case 'crimson_blood_link': {
      const activeDaily = dailyGoals.filter(g => !g.completed);
      if (activeDaily.length < 2) {
        showNotification('❌ Você precisa de pelo menos 2 metas diárias ativas!');
        return false;
      }
      showNotification('❤️‍🔥 O Carmesim aguarda... Selecione 2 metas para criar a ligação de sangue!');
      return 'select_goals_crimson';
    }

    case 'collector_inventory_xp': {
      const inventoryCount = inventory.length;
      if (inventoryCount === 0) {
        showNotification('❌ Você não tem itens no inventário!');
        return false;
      }
      const xpGained = inventoryCount * 100;
      setXP(xp + xpGained);
      showNotification(`📦 O Colecionador concedeu ${xpGained} XP (${inventoryCount} itens × 100)!`);
      return true;
    }

    default:
      showNotification('❌ Efeito de carta não implementado!');
      return false;
  }
};

export const applySerpentEffect = (goal, dailyGoals, setDailyGoals, showNotification) => {
  const updatedGoal = {
    ...goal,
    serpentActive: true,
    serpentDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    boostedPoints: (goal.boostedPoints || goal.points) * 2
  };

  setDailyGoals(dailyGoals.map(g => g.id === goal.id ? updatedGoal : g));
  showNotification(`🐍 A Serpente dobrou os pontos de "${goal.text}"! Complete em 24h ou perca o dobro!`);
};

export const applyKingEffect = (goal, dailyGoals, setDailyGoals, showNotification) => {
  const updatedGoal = {
    ...goal,
    kingBoost: true,
    boostedPoints: (goal.boostedPoints || goal.points) * 3
  };

  setDailyGoals(dailyGoals.map(g => g.id === goal.id ? updatedGoal : g));
  showNotification(`👑 O Rei triplicou os pontos de "${goal.text}"!`);
};

export const applySageEffect = (goals, dailyGoals, setDailyGoals, showNotification) => {
  if (goals.length !== 2) {
    showNotification('❌ Selecione exatamente 2 metas!');
    return;
  }

  const updatedGoals = dailyGoals.map(g => {
    if (goals.some(selected => selected.id === g.id)) {
      return { ...g, sageBoost: true };
    }
    return g;
  });

  setDailyGoals(updatedGoals);
  showNotification(`📚 O Sábio aumentou o XP de 2 metas em +50%!`);
};

export const applyThornEffect = (goal, dailyGoals, setDailyGoals, showNotification) => {
  const updatedGoal = {
    ...goal,
    thornActive: true
  };

  setDailyGoals(dailyGoals.map(g => g.id === goal.id ? updatedGoal : g));
  showNotification(`⚡ O Espinho foi aplicado em "${goal.text}"! Se expirar, receberá 20% dos pontos e XP.`);
};

export const applyShadowFlameEffect = (goal, dailyGoals, setDailyGoals, showNotification) => {
  const updatedGoal = {
    ...goal,
    shadowFlameActive: true,
    boostedPoints: (goal.boostedPoints || goal.points) + 100
  };

  setDailyGoals(dailyGoals.map(g => g.id === goal.id ? updatedGoal : g));
  showNotification(`💀🔥 A Chama Sombria aumentou "${goal.text}" em +100 pts! Complete ou perca toda a sequência!`);
};

export const applyCrimsonEffect = (goals, dailyGoals, setDailyGoals, showNotification) => {
  if (goals.length !== 2) {
    showNotification('❌ Selecione exatamente 2 metas!');
    return;
  }

  const updatedGoals = dailyGoals.map(g => {
    if (goals.some(selected => selected.id === g.id)) {
      return { 
        ...g, 
        crimsonBoost: true,
        crimsonLinkedWith: goals.find(linked => linked.id !== g.id).id,
        boostedPoints: Math.floor((g.boostedPoints || g.points) * 1.6),
        bonusXP: (g.bonusXP || 0) + Math.floor((g.type === 'daily' ? 50 : 200) * 0.6)
      };
    }
    return g;
  });

  setDailyGoals(updatedGoals);
  showNotification(`❤️‍🔥 O Carmesim criou uma ligação de sangue entre 2 metas! (+60% recompensas)`);
};
