import { useState, useEffect, useRef } from 'react';
import { Trophy, Plus, Check, X, Moon, Sun, Monitor, ShoppingBag, Sparkles, Package, Award, Flame, Gift, Scroll, Shield, BookOpen, Repeat, Shuffle, User, Target, Gem, Ghost, CloudSun, Wand2, Waves, AlarmClock, Trees, Drama, ShieldCheck, Snowflake, Skull, Circle, Heart, Clock, Coins, Sunrise, Zap, Wind, Hexagon, Trash2, Eclipse, Archive, Bird } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateDailyItems } from './utils/shopItems';
import { getUserCards, addCard, useCard, getRandomCardByRarity, getCardDefinitions, getDiscoveredCards } from './utils/cardSystem';
import { executeCardEffect, applySerpentEffect, applyKingEffect, applySageEffect, applyThornEffect, applyShadowFlameEffect, applyCrimsonEffect } from './utils/cardEffects';
import GoalCard from './components/GoalCard';
import Shop from './components/Shop';
import ThemeToggle from './components/ThemeToggle';
import Inventory from './components/Inventory';
import ProgressModal from './components/ProgressModal';
import AchievementsModal from './components/AchievementsModal';
import ChestModal from './components/ChestModal';
import CardsModal from './components/CardsModal';
import SpecialGoalCard from './components/SpecialGoalCard';
import BestiaryModal from './components/BestiaryModal';
import './App.css';

const POINTS_PER_DAILY_GOAL = 25;
const XP_PER_DAILY_GOAL = 50;
const POINTS_PER_WEEKLY_GOAL = 100;
const XP_PER_WEEKLY_GOAL = 200;
const POINTS_PER_SPECIAL_GOAL = 150;
const XP_PER_SPECIAL_GOAL = 300;

function App() {
  const { theme, setTheme } = useTheme();
  const [dailyGoals, setDailyGoals] = useLocalStorage('dailyGoals', []);
  const [weeklyGoals, setWeeklyGoals] = useLocalStorage('weeklyGoals', []);
  const [newGoalText, setNewGoalText] = useState('');
  const [goalType, setGoalType] = useState('daily');
  const [points, setPoints] = useLocalStorage('points', 0);
  const [level, setLevel] = useLocalStorage('level', 1);
  const [xp, setXP] = useLocalStorage('xp', 0);
  const [showShop, setShowShop] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [inventory, setInventory] = useLocalStorage('inventory', []);
  const [shopItems, setShopItems] = useLocalStorage('shopItems', []);
  const [lastShopUpdate, setLastShopUpdate] = useLocalStorage('lastShopUpdate', '');
  const [lastDailyReset, setLastDailyReset] = useLocalStorage('lastDailyReset', '');
  const [lastWeeklyReset, setLastWeeklyReset] = useLocalStorage('lastWeeklyReset', '');
  const [achievements, setAchievements] = useLocalStorage('achievements', []);
  const [totalGoalsCreated, setTotalGoalsCreated] = useLocalStorage('totalGoalsCreated', 0);
  const [currentStreak, setCurrentStreak] = useLocalStorage('currentStreak', 0);
  const [maxStreak, setMaxStreak] = useLocalStorage('maxStreak', 0);
  const [lastActivityDate, setLastActivityDate] = useLocalStorage('lastActivityDate', '');
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showAchievementsModal, setShowAchievementsModal] = useState(false);
  const [itemsUsed, setItemsUsed] = useLocalStorage('itemsUsed', 0);
  const [userCards, setUserCards] = useState(getUserCards());
  const [showChest, setShowChest] = useState(false);
  const [chestType, setChestType] = useState('daily');
  const [chestCards, setChestCards] = useState([]);
  const [showCards, setShowCards] = useState(false);
  const [showBestiary, setShowBestiary] = useState(false);
  const [lastDailyChest, setLastDailyChest] = useLocalStorage('lastDailyChest', '');
  const [lastLevelUp, setLastLevelUp] = useLocalStorage('lastLevelUp', 1);
  const [specialGoals, setSpecialGoals] = useLocalStorage('specialGoals', []);
  const [streakProtection, setStreakProtection] = useLocalStorage('streakProtection', false);
  const [chestsOpened, setChestsOpened] = useLocalStorage('chestsOpened', 0);
  const [cardSelectMode, setCardSelectMode] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [affinitySlotGoal, setAffinitySlotGoal] = useLocalStorage('affinitySlotGoal', null);
  const [affinityDragOver, setAffinityDragOver] = useState(false);
  const [secretCommandInput, setSecretCommandInput] = useState('');
  const currentXP = useRef(xp);
  const currentPoints = useRef(points);
  const currentLevel = useRef(level);
  const currentAchievements = useRef(achievements);
  
  useEffect(() => {
    currentXP.current = xp;
    currentPoints.current = points;
    currentLevel.current = level;
    currentAchievements.current = achievements;
  }, [xp, points, level, achievements]);

  const xpForNextLevel = level * 50;
  const allGoals = [...dailyGoals, ...weeklyGoals];
  const completedGoals = allGoals.filter(g => g.completed).length;
  const activeDailyGoals = dailyGoals.filter(g => !g.completed && (!affinitySlotGoal || affinitySlotGoal.id !== g.id));
  const activeWeeklyGoals = weeklyGoals.filter(g => !g.completed && (!affinitySlotGoal || affinitySlotGoal.id !== g.id));

  const getLevelColor = (lvl) => {
    if (lvl >= 50) return { primary: '#1a1a1a', secondary: '#000000' }; // Preto (Eterno)
    if (lvl >= 45) return { primary: '#4c1d95', secondary: '#6b21a8' }; // Roxo Escuro  
    if (lvl >= 40) return { primary: '#7c3aed', secondary: '#a78bfa' }; // Roxo
    if (lvl >= 35) return { primary: '#ec4899', secondary: '#f9a8d4' }; // Rosa
    if (lvl >= 30) return { primary: '#ef4444', secondary: '#f87171' }; // Vermelho
    if (lvl >= 25) return { primary: '#f97316', secondary: '#fb923c' }; // Laranja
    if (lvl >= 20) return { primary: '#eab308', secondary: '#facc15' }; // Amarelo
    if (lvl >= 15) return { primary: '#22c55e', secondary: '#4ade80' }; // Verde
    if (lvl >= 10) return { primary: '#06b6d4', secondary: '#22d3ee' }; // Ciano
    if (lvl >= 5) return { primary: '#3b82f6', secondary: '#60a5fa' }; // Azul
    return { primary: '#6366f1', secondary: '#818cf8' }; // Índigo (padrão)
  };

  const levelColors = getLevelColor(level);

  const getStreakColor = (streak) => {
    if (streak >= 45) return { primary: '#000000', secondary: '#1a1a1a', glow: '0 0 35px rgba(0, 0, 0, 0.9)', name: 'Eterno' };
    if (streak >= 40) return { primary: '#4c1d95', secondary: '#6b21a8', glow: '0 0 30px rgba(76, 29, 149, 0.8)', name: 'Divino' };
    if (streak >= 35) return { primary: '#6b21a8', secondary: '#9333ea', glow: '0 0 28px rgba(147, 51, 234, 0.7)', name: 'Lendário' };
    if (streak >= 30) return { primary: '#7e22ce', secondary: '#a855f7', glow: '0 0 25px rgba(168, 85, 247, 0.65)', name: 'Épico' };
    if (streak >= 25) return { primary: '#1e3a8a', secondary: '#3b82f6', glow: '0 0 22px rgba(59, 130, 246, 0.6)', name: 'Mítico' };
    if (streak >= 20) return { primary: '#0c4a6e', secondary: '#0284c7', glow: '0 0 20px rgba(2, 132, 199, 0.55)', name: 'Celestial' };
    if (streak >= 15) return { primary: '#ea580c', secondary: '#f97316', glow: '0 0 18px rgba(249, 115, 22, 0.5)', name: 'Ardente' };
    if (streak >= 10) return { primary: '#dc2626', secondary: '#ef4444', glow: '0 0 15px rgba(239, 68, 68, 0.45)', name: 'Flamejante' };
    if (streak >= 7) return { primary: '#be123c', secondary: '#f43f5e', glow: '0 0 13px rgba(244, 63, 94, 0.4)', name: 'Intenso' };
    if (streak >= 5) return { primary: '#f59e0b', secondary: '#fbbf24', glow: '0 0 12px rgba(251, 191, 36, 0.35)', name: 'Aquecendo' };
    return { primary: '#fbbf24', secondary: '#fef3c7', glow: '0 0 10px rgba(251, 191, 36, 0.25)', name: 'Iniciante' };
  };

  const streakColors = getStreakColor(currentStreak);

  useEffect(() => {
    const today = new Date().toDateString();
    if (lastShopUpdate !== today) {
      setShopItems(generateDailyItems());
      setLastShopUpdate(today);
    }
  }, [lastShopUpdate, setShopItems, setLastShopUpdate]);

  useEffect(() => {
    const now = new Date();
    const today = now.toDateString();
    
    if (lastDailyReset !== today) {
      setDailyGoals([]);
      setLastDailyReset(today);
    }

    const getWeekKey = (date) => {
      const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
      const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
      const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
      return `${date.getFullYear()}-W${weekNumber}`;
    };

    const currentWeekKey = getWeekKey(now);
    if (lastWeeklyReset !== currentWeekKey) {
      setWeeklyGoals([]);
      setLastWeeklyReset(currentWeekKey);
    }
  }, [lastDailyReset, lastWeeklyReset, setDailyGoals, setWeeklyGoals, setLastDailyReset, setLastWeeklyReset]);

  useEffect(() => {
    const today = new Date().toDateString();
    if (lastDailyChest !== today) {
      const numCards = Math.random() < 0.5 ? 1 : 2;
      const cards = [];
      for (let i = 0; i < numCards; i++) {
        cards.push(getRandomCardByRarity());
      }
      setChestCards(cards);
      setChestType('daily');
      setShowChest(true);
      setLastDailyChest(today);
    }
  }, [lastDailyChest, setLastDailyChest]);

  useEffect(() => {
    if (level > lastLevelUp) {
      const levelDiff = level - lastLevelUp;
      const cards = [];
      for (let i = 0; i < levelDiff; i++) {
        const numCards = Math.random() < 0.5 ? 1 : 2;
        for (let j = 0; j < numCards; j++) {
          cards.push(getRandomCardByRarity());
        }
      }
      setChestCards(cards);
      setChestType('level');
      setShowChest(true);
      setLastLevelUp(level);
    }
  }, [level, lastLevelUp, setLastLevelUp]);

  useEffect(() => {
    if (lastActivityDate) {
      const lastDate = new Date(lastActivityDate);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const today = new Date().toDateString();
      
      if (lastDate.toDateString() !== today && lastDate.toDateString() !== yesterday.toDateString()) {
        if (!streakProtection) {
          setCurrentStreak(0);
        } else {
          setStreakProtection(false);
          showNotification('🛡️ Proteção de sequência ativada! Sua sequência foi salva!');
        }
      }
    }
  }, [lastActivityDate]);

  const addGoal = () => {
    if (!newGoalText.trim()) return;

    if (newGoalText === 'GIMMEALLCARDS') {
      const allCardDefs = getCardDefinitions();
      allCardDefs.forEach(cardDef => {
        const newCard = addCard(cardDef);
        if (newCard) {
          setUserCards(prev => [...prev, newCard]);
        }
      });
      showNotification('🎴 Comando secreto ativado! Você ganhou todas as cartas!');
      setNewGoalText('');
      return;
    }

    const newGoal = {
      id: Date.now(),
      text: newGoalText,
      completed: false,
      points: goalType === 'daily' ? POINTS_PER_DAILY_GOAL : POINTS_PER_WEEKLY_GOAL,
      type: goalType,
      createdAt: new Date().toISOString()
    };

    if (goalType === 'daily') {
      setDailyGoals([...dailyGoals, newGoal]);
    } else {
      setWeeklyGoals([...weeklyGoals, newGoal]);
    }
    setNewGoalText('');
    
    const newTotalCreated = totalGoalsCreated + 1;
    setTotalGoalsCreated(newTotalCreated);
    setTimeout(() => {
      checkAchievements({ level, completedGoals, inventory, totalGoalsCreated: newTotalCreated, cardsOwned: userCards.length, chestsOpened });
    }, 100);
  };

  useEffect(() => {
    const today = new Date().toDateString();
    
    if (!lastActivityDate) {
      return;
    }

    const lastDate = new Date(lastActivityDate);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastDate.toDateString() === yesterday.toDateString()) {
      return;
    }
    
    if (lastDate.toDateString() !== today && lastDate.toDateString() !== yesterday.toDateString()) {
      setCurrentStreak(0);
    }
  }, [lastActivityDate, setCurrentStreak]);

  const completeGoal = (goalId, type) => {
    const goalsList = type === 'daily' ? dailyGoals : weeklyGoals;
    const setGoalsList = type === 'daily' ? setDailyGoals : setWeeklyGoals;
    const goal = goalsList.find(g => g.id === goalId);
    if (!goal || goal.completed) return;

    const goalXP = type === 'daily' ? XP_PER_DAILY_GOAL : XP_PER_WEEKLY_GOAL;
    const bonusXP = goal.bonusXP || 0;
    const isAffinitySlot = affinitySlotGoal && affinitySlotGoal.id === goalId;
    const affinityBonus = isAffinitySlot ? Math.floor(goalXP * 0.5) : 0;
    const totalXP = goalXP + bonusXP + affinityBonus;
    const actualPoints = goal.boostedPoints || goal.points;
    
    localStorage.setItem('lastCompletedGoal', JSON.stringify({ points: actualPoints, xp: totalXP }));
    localStorage.setItem('lastCompletedGoalFull', JSON.stringify({ text: goal.text, points: actualPoints, type: goal.type }));
    
    setGoalsList(goalsList.map(g => g.id === goalId ? { ...g, completed: true } : g));
    
    if (isAffinitySlot) {
      setAffinitySlotGoal(null);
      showNotification(`✅ Meta concluída! +${actualPoints} pts / +${totalXP} XP 💎 (Bônus de Afinidade +${affinityBonus} XP!)`);
    } else {
      showNotification(`✅ Meta concluída! +${actualPoints} pts / +${totalXP} XP`);
    }
    
    const today = new Date().toDateString();
    if (lastActivityDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const lastDate = new Date(lastActivityDate);
      
      const newStreak = lastDate.toDateString() === yesterday.toDateString() 
        ? currentStreak + 1 
        : 1;
      
      setCurrentStreak(newStreak);
      setLastActivityDate(today);
      
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
        showNotification(`🔥 Nova sequência máxima: ${newStreak} dias!`);
      }
    }
    
    addRewards({ 
      xp: totalXP, 
      points: actualPoints, 
      completedGoalsIncrement: 1 
    });
  };

  const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  const handleClaimChestCards = (cards) => {
    const newCardsAdded = [];
    cards.forEach(card => {
      const newCard = addCard(card);
      if (newCard) {
        setUserCards(prev => [...prev, newCard]);
        newCardsAdded.push(newCard);
      }
    });
    const newChestsOpened = chestsOpened + 1;
    setChestsOpened(newChestsOpened);
    showNotification(`🎁 Você ganhou ${cards.length} carta${cards.length > 1 ? 's' : ''}!`);
    
    setTimeout(() => {
      checkAchievements({ 
        level, 
        completedGoals, 
        inventory, 
        totalGoalsCreated, 
        cardsOwned: userCards.length + newCardsAdded.length, 
        chestsOpened: newChestsOpened 
      });
    }, 100);
  };

  const handleUseCard = (card) => {
    const gameState = {
      points,
      xp,
      level,
      currentStreak,
      lastActivityDate,
      dailyGoals,
      inventory,
      theme,
      streakProtection
    };

    const callbacks = {
      setPoints,
      setXP,
      setCurrentStreak,
      setLastActivityDate,
      setInventory,
      setDailyGoals,
      setStreakProtection,
      showNotification,
      setMaxStreak,
      maxStreak,
      setShopItems
    };

    const result = executeCardEffect(card, gameState, callbacks);

    if (result === 'select_goal') {
      setCardSelectMode('single');
      setSelectedCard(card);
      setShowCards(false);
    } else if (result === 'select_goals_xp') {
      setCardSelectMode('multiple');
      setSelectedCard(card);
      setSelectedGoals([]);
      setShowCards(false);
    } else if (result === 'select_goals_crimson') {
      setCardSelectMode('crimson');
      setSelectedCard(card);
      setSelectedGoals([]);
      setShowCards(false);
    } else if (result === 'create_green_goal') {
      const newGoal = {
        id: Date.now(),
        text: 'Meta Especial - Edite-me!',
        completed: false,
        points: POINTS_PER_SPECIAL_GOAL,
        type: 'special',
        createdAt: new Date().toISOString()
      };
      setSpecialGoals([...specialGoals, newGoal]);
      const usedCardResult = useCard(card.instanceId);
      if (usedCardResult) {
        setUserCards(getUserCards());
      }
      showNotification(`Meta especial verde criada! Edite e complete em 2 dias! (+${POINTS_PER_SPECIAL_GOAL} pts / +${XP_PER_SPECIAL_GOAL} XP)`);
    } else if (card.effect === 'freeze_deadlines') {
      const frozenGoals = dailyGoals.map(g => ({ ...g, frozen: true, frozenUntil: Date.now() + 24 * 60 * 60 * 1000 }));
      setDailyGoals(frozenGoals);
      const usedCardResult = useCard(card.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      showNotification('❄️ Todas as metas diárias foram congeladas por 24h!');
    } else if (card.effect === 'create_shadow_goal') {
      const newGoal = {
        id: Date.now(),
        text: 'Meta Sombria - Edite-me!',
        completed: false,
        points: 200,
        penalty: { xp: 100, points: 100 },
        type: 'shadow',
        createdAt: new Date().toISOString()
      };
      setSpecialGoals([...specialGoals, newGoal]);
      const usedCardResult = useCard(card.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      showNotification('Meta sombria criada! Cuidado: se não completar ou deletar, perde 100 XP e 100 pts!');
    } else if (card.effect === 'shadow_flame_boost' || card.effect === 'arcane_boost') {
      setCardSelectMode('single');
      setSelectedCard(card);
      setShowCards(false);
    } else if (card.effect === 'queen_boost') {
      setCardSelectMode('weekly');
      setSelectedCard(card);
      setShowCards(false);
    } else if (card.effect === 'create_surprise_goal') {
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
      setSpecialGoals([...specialGoals, newGoal]);
      const usedCardResult = useCard(card.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      showNotification('O Forasteiro criou uma meta surpresa!');
    } else if (result) {
      const usedCardResult = useCard(card.instanceId);
      if (usedCardResult) {
        setUserCards(getUserCards());
      }
    }
  };

  const handleGoalSelect = (goal) => {
    if (!selectedCard) return;

    if (cardSelectMode === 'weekly' && goal.type !== 'weekly') {
      showNotification('❌ A Rainha só pode ser usada em metas semanais!');
      return;
    }

    if (selectedCard.effect === 'double_or_nothing') {
      applySerpentEffect(goal, dailyGoals, setDailyGoals, showNotification);
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) {
        setUserCards(getUserCards());
      }
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'king_boost') {
      applyKingEffect(goal, dailyGoals, setDailyGoals, showNotification);
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) {
        setUserCards(getUserCards());
      }
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'thorn_expired_goal') {
      applyThornEffect(goal, dailyGoals, setDailyGoals, showNotification);
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) {
        setUserCards(getUserCards());
      }
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'shadow_flame_boost') {
      applyShadowFlameEffect(goal, dailyGoals, setDailyGoals, showNotification);
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'arcane_boost') {
      const randomBoost = Math.floor(Math.random() * 100) + 50;
      const boostedGoal = { ...goal, boostedPoints: (goal.boostedPoints || goal.points) + randomBoost, arcaneBoost: true };
      setDailyGoals(dailyGoals.map(g => g.id === goal.id ? boostedGoal : g));
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      showNotification('✨ O Arcano aplicou um boost misterioso na meta!');
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'queen_boost') {
      const boostedGoal = { ...goal, boostedPoints: (goal.boostedPoints || goal.points) + 50, queenBoost: true, bonusXP: 100 };
      setWeeklyGoals(weeklyGoals.map(g => g.id === goal.id ? boostedGoal : g));
      const usedCardResult = useCard(selectedCard.instanceId);
      if (usedCardResult) setUserCards(getUserCards());
      showNotification('👑 A Rainha abençoou a meta! +50 pts e +100 XP!');
      setCardSelectMode(null);
      setSelectedCard(null);
    } else if (selectedCard.effect === 'boost_xp') {
      const newSelected = [...selectedGoals, goal];
      setSelectedGoals(newSelected);
      
      if (newSelected.length === 2) {
        applySageEffect(newSelected, dailyGoals, setDailyGoals, showNotification);
        const usedCardResult = useCard(selectedCard.instanceId);
        if (usedCardResult) {
          setUserCards(getUserCards());
        }
        setCardSelectMode(null);
        setSelectedCard(null);
        setSelectedGoals([]);
      }
    } else if (selectedCard.effect === 'crimson_blood_link') {
      const newSelected = [...selectedGoals, goal];
      setSelectedGoals(newSelected);
      
      if (newSelected.length === 2) {
        applyCrimsonEffect(newSelected, dailyGoals, setDailyGoals, showNotification);
        const usedCardResult = useCard(selectedCard.instanceId);
        if (usedCardResult) {
          setUserCards(getUserCards());
        }
        setCardSelectMode(null);
        setSelectedCard(null);
        setSelectedGoals([]);
      }
    }
  };

  const completeSpecialGoal = (goalId) => {
    const goal = specialGoals.find(g => g.id === goalId);
    if (!goal || goal.completed) return;

    setSpecialGoals(specialGoals.map(g => g.id === goalId ? { ...g, completed: true } : g));
    showNotification(`✅ Meta especial concluída! +${goal.points} pts / +${XP_PER_SPECIAL_GOAL} XP`);

    const today = new Date().toDateString();
    if (lastActivityDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const lastDate = new Date(lastActivityDate);
      
      const newStreak = lastDate.toDateString() === yesterday.toDateString() 
        ? currentStreak + 1 
        : 1;
      
      setCurrentStreak(newStreak);
      setLastActivityDate(today);
      
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
        showNotification(`🔥 Nova sequência máxima: ${newStreak} dias!`);
      }
    }
    
    addRewards({ 
      xp: XP_PER_SPECIAL_GOAL, 
      points: goal.points, 
      completedGoalsIncrement: 1 
    });
  };

  const deleteSpecialGoal = (goalId) => {
    const penaltyPoints = Math.floor(POINTS_PER_SPECIAL_GOAL / 2);
    if (window.confirm(`Deletar meta verde resulta em -${penaltyPoints} pts. Confirmar?`)) {
      setSpecialGoals(specialGoals.filter(g => g.id !== goalId));
      setPoints(Math.max(0, points - penaltyPoints));
      showNotification(`🗑️ Meta verde deletada (-${penaltyPoints} pts)`);
    }
  };

  const editSpecialGoal = (goalId, newText) => {
    setSpecialGoals(specialGoals.map(g => 
      g.id === goalId ? { ...g, text: newText } : g
    ));
  };

  const deleteGoal = (goalId, type) => {
    if (type === 'daily') {
      setDailyGoals(dailyGoals.filter(g => g.id !== goalId));
    } else {
      setWeeklyGoals(weeklyGoals.filter(g => g.id !== goalId));
    }
  };

  const addRewards = ({ xp: xpGain, points: pointsGain, completedGoalsIncrement = 0 }) => {
    let computedXP = currentXP.current + xpGain;
    let computedLevel = currentLevel.current;
    let xpThreshold = currentLevel.current * 50;

    while (computedXP >= xpThreshold) {
      computedLevel += 1;
      computedXP -= xpThreshold;
      xpThreshold = computedLevel * 50;
      showNotification(`🎉 Nível ${computedLevel} alcançado!`);
    }

    const computedPoints = currentPoints.current + pointsGain;
    
    currentXP.current = computedXP;
    currentPoints.current = computedPoints;
    currentLevel.current = computedLevel;
    
    setXP(computedXP);
    setPoints(computedPoints);
    setLevel(computedLevel);

    setTimeout(() => {
      checkAchievements({ 
        level: computedLevel, 
        completedGoals: completedGoals + completedGoalsIncrement, 
        inventory,
        totalGoalsCreated,
        cardsOwned: userCards.length,
        chestsOpened
      });
    }, 50);
  };

  const getAllAchievementDefs = (currentLevel, totalCompleted, currentInventory, totalGoalsCreated, totalItemsUsed, cardsOwned, chestsOpenedCount) => [
    { id: 'first_goal_created', name: 'Bem-vindo!', description: 'Adicione sua primeira meta', tier: 'bronze', xp: 25, points: 10, check: () => totalGoalsCreated >= 1 },
    { id: 'goals_created_5', name: 'Planejador', description: 'Adicione 3 metas', tier: 'bronze', xp: 40, points: 20, check: () => totalGoalsCreated >= 3 },
    { id: 'goals_created_10', name: 'Estrategista', description: 'Adicione 5 metas', tier: 'bronze', xp: 60, points: 30, check: () => totalGoalsCreated >= 5 },
    { id: 'goals_created_25', name: 'Visionário', description: 'Adicione 10 metas', tier: 'prata', xp: 100, points: 50, check: () => totalGoalsCreated >= 10 },
    { id: 'first_goal', name: 'Primeira Conquista', description: 'Conclua sua primeira meta', tier: 'bronze', xp: 50, points: 20, check: () => totalCompleted >= 1 },
    { id: 'goal_master_3', name: 'Persistente', description: 'Conclua 2 metas', tier: 'bronze', xp: 30, points: 15, check: () => totalCompleted >= 2 },
    { id: 'goal_master_5', name: 'Focado', description: 'Conclua 3 metas', tier: 'bronze', xp: 40, points: 20, check: () => totalCompleted >= 3 },
    { id: 'goal_master_10', name: 'Mestre das Metas I', description: 'Conclua 5 metas', tier: 'bronze', xp: 100, points: 50, check: () => totalCompleted >= 5 },
    { id: 'goal_master_15', name: 'Dedicado', description: 'Conclua 8 metas', tier: 'prata', xp: 150, points: 75, check: () => totalCompleted >= 8 },
    { id: 'goal_master_25', name: 'Mestre das Metas II', description: 'Conclua 12 metas', tier: 'prata', xp: 200, points: 100, check: () => totalCompleted >= 12 },
    { id: 'goal_master_50', name: 'Mestre das Metas III', description: 'Conclua 25 metas', tier: 'ouro', xp: 400, points: 200, check: () => totalCompleted >= 25 },
    { id: 'goal_master_100', name: 'Lenda Viva', description: 'Conclua 50 metas', tier: 'ouro', xp: 1000, points: 500, check: () => totalCompleted >= 50 },
    { id: 'level_3', name: 'Em Ascensão', description: 'Chegue no nível 3', tier: 'bronze', xp: 75, points: 30, check: () => currentLevel >= 3 },
    { id: 'level_5', name: 'Determinado', description: 'Chegue no nível 5', tier: 'bronze', xp: 100, points: 50, check: () => currentLevel >= 5 },
    { id: 'level_10', name: 'Campeão', description: 'Chegue no nível 10', tier: 'prata', xp: 250, points: 125, check: () => currentLevel >= 10 },
    { id: 'level_15', name: 'Herói', description: 'Chegue no nível 15', tier: 'prata', xp: 350, points: 175, check: () => currentLevel >= 15 },
    { id: 'level_20', name: 'Lendário', description: 'Chegue no nível 20', tier: 'ouro', xp: 500, points: 250, check: () => currentLevel >= 20 },
    { id: 'level_30', name: 'Divino', description: 'Chegue no nível 30', tier: 'ouro', xp: 800, points: 400, check: () => currentLevel >= 30 },
    { id: 'first_item', name: 'Primeiro Tesouro', description: 'Compre seu primeiro item na loja', tier: 'bronze', xp: 30, points: 15, check: () => currentInventory.length >= 1 },
    { id: 'collector_5', name: 'Colecionador Iniciante', description: 'Tenha 3 itens no inventário', tier: 'bronze', xp: 60, points: 25, check: () => currentInventory.length >= 3 },
    { id: 'collector_10', name: 'Colecionador', description: 'Tenha 5 itens no inventário', tier: 'bronze', xp: 80, points: 40, check: () => currentInventory.length >= 5 },
    { id: 'collector_15', name: 'Colecionador Avançado', description: 'Tenha 8 itens no inventário', tier: 'prata', xp: 150, points: 75, check: () => currentInventory.length >= 8 },
    { id: 'collector_25', name: 'Acumulador', description: 'Tenha 12 itens no inventário', tier: 'prata', xp: 200, points: 100, check: () => currentInventory.length >= 12 },
    { id: 'collector_30', name: 'Colecionador Mestre', description: 'Tenha 15 itens no inventário', tier: 'ouro', xp: 300, points: 150, check: () => currentInventory.length >= 15 },
    { id: 'collector_50', name: 'Tesouro Vivo', description: 'Tenha 25 itens no inventário', tier: 'ouro', xp: 600, points: 300, check: () => currentInventory.length >= 25 },
    { id: 'first_item_used', name: 'Tático', description: 'Use seu primeiro item em uma meta', tier: 'bronze', xp: 50, points: 25, check: () => totalItemsUsed >= 1 },
    { id: 'items_used_5', name: 'Estrategista de Itens', description: 'Use 3 itens em metas', tier: 'bronze', xp: 75, points: 35, check: () => totalItemsUsed >= 3 },
    { id: 'items_used_10', name: 'Usuário Experiente', description: 'Use 5 itens em metas', tier: 'prata', xp: 150, points: 75, check: () => totalItemsUsed >= 5 },
    { id: 'items_used_25', name: 'Mestre dos Itens', description: 'Use 12 itens em metas', tier: 'prata', xp: 250, points: 125, check: () => totalItemsUsed >= 12 },
    { id: 'items_used_50', name: 'Lenda dos Itens', description: 'Use 25 itens em metas', tier: 'ouro', xp: 500, points: 250, check: () => totalItemsUsed >= 25 },
    { id: 'first_card', name: 'Colecionador de Cartas', description: 'Ganhe sua primeira carta', tier: 'bronze', xp: 40, points: 20, check: () => cardsOwned >= 1 },
    { id: 'cards_5', name: 'Baralho Iniciante', description: 'Tenha 5 cartas', tier: 'bronze', xp: 80, points: 40, check: () => cardsOwned >= 5 },
    { id: 'cards_10', name: 'Colecionador Ávido', description: 'Tenha 10 cartas', tier: 'prata', xp: 150, points: 75, check: () => cardsOwned >= 10 },
    { id: 'cards_20', name: 'Mestre do Baralho', description: 'Tenha 20 cartas', tier: 'ouro', xp: 300, points: 150, check: () => cardsOwned >= 20 },
    { id: 'first_chest', name: 'Caçador de Tesouros', description: 'Abra seu primeiro baú', tier: 'bronze', xp: 50, points: 25, check: () => chestsOpenedCount >= 1 },
    { id: 'chests_5', name: 'Explorador', description: 'Abra 5 baús', tier: 'bronze', xp: 100, points: 50, check: () => chestsOpenedCount >= 5 },
    { id: 'chests_10', name: 'Desbravador', description: 'Abra 10 baús', tier: 'prata', xp: 200, points: 100, check: () => chestsOpenedCount >= 10 },
    { id: 'chests_25', name: 'Lorde dos Baús', description: 'Abra 25 baús', tier: 'ouro', xp: 500, points: 250, check: () => chestsOpenedCount >= 25 },
  ];

  const checkAchievements = ({ level: currentLevel, completedGoals: totalCompleted, inventory: currentInventory, totalGoalsCreated: goalsCreated, itemsUsed: usedItems, cardsOwned, chestsOpened: chestsOpenedCount }) => {
    const achievementDefs = getAllAchievementDefs(currentLevel, totalCompleted, currentInventory, goalsCreated || totalGoalsCreated, usedItems || itemsUsed, cardsOwned || userCards.length, chestsOpenedCount || chestsOpened);

    const currentAchList = currentAchievements.current;
    const newAchievements = [...currentAchList];
    let hasNewAchievement = false;

    achievementDefs.forEach(ach => {
      if (!currentAchList.find(a => a.id === ach.id) && ach.check()) {
        newAchievements.push({ ...ach, unlockedAt: new Date().toISOString(), claimed: false });
        hasNewAchievement = true;
        showNotification(`🏆 Marco desbloqueado: ${ach.name}! Colete a recompensa na aba de Marcos`);
      }
    });

    if (hasNewAchievement) {
      currentAchievements.current = newAchievements;
      setAchievements(newAchievements);
    }
  };

  const claimAchievement = (achievementId) => {
    const achievement = achievements.find(a => a.id === achievementId);
    if (!achievement || achievement.claimed) return;

    const updatedAchievements = achievements.map(a => 
      a.id === achievementId ? { ...a, claimed: true } : a
    );
    setAchievements(updatedAchievements);
    currentAchievements.current = updatedAchievements;

    addRewards({ xp: achievement.xp, points: achievement.points });
    showNotification(`✨ Recompensa coletada: +${achievement.xp} XP / +${achievement.points} pts`);
  };

  const buyItem = (item) => {
    if (points < item.price) return;
    
    const newInventory = [...inventory, { ...item, purchasedAt: new Date().toISOString() }];
    setPoints(points - item.price);
    setInventory(newInventory);
    setShopItems(shopItems.map(i => 
      i.id === item.id ? { ...i, stock: i.stock - 1 } : i
    ));
    setTimeout(() => {
      checkAchievements({ level, completedGoals, inventory: newInventory, totalGoalsCreated, cardsOwned: userCards.length, chestsOpened });
    }, 100);
  };

  const useItemOnGoal = (goalId, itemIndex, item) => {
    const goalsList = dailyGoals;
    const goal = goalsList.find(g => g.id === goalId);
    if (!goal || goal.completed) return;

    const rarityMultipliers = {
      'Comum': 1.5,
      'Incomum': 2,
      'Raro': 3,
      'Épico': 4,
      'Lendário': 5
    };

    const rarityTimeBonus = {
      'Comum': 1,
      'Incomum': 2,
      'Raro': 3,
      'Épico': 4,
      'Lendário': 6
    };

    const multiplier = rarityMultipliers[item.rarity] || 1.2;
    const timeBonus = rarityTimeBonus[item.rarity] || 1;
    const currentPoints = goal.boostedPoints || goal.points;
    const boostedPoints = Math.floor(currentPoints * multiplier);

    const updatedGoal = {
      ...goal,
      boostedPoints: boostedPoints,
      timeBonus: timeBonus,
      usedItem: item
    };

    setDailyGoals(goalsList.map(g => g.id === goalId ? updatedGoal : g));
    
    const newInventory = inventory.filter((_, index) => index !== itemIndex);
    setInventory(newInventory);
    
    const newItemsUsed = itemsUsed + 1;
    setItemsUsed(newItemsUsed);
    
    setShowInventory(false);
    
    showNotification(`✨ ${item.name} usado! +${timeBonus}h de tempo e +${Math.floor((multiplier - 1) * 100)}% de recompensa`);
    
    setTimeout(() => {
      checkAchievements({ level, completedGoals, inventory: newInventory, totalGoalsCreated, itemsUsed: newItemsUsed, cardsOwned: userCards.length, chestsOpened });
    }, 100);
  };

  const clearCompletedGoals = () => {
    if (window.confirm('Tem certeza que deseja limpar o histórico de metas concluídas?')) {
      setDailyGoals(dailyGoals.filter(g => !g.completed));
      setWeeklyGoals(weeklyGoals.filter(g => !g.completed));
      showNotification('🗑️ Histórico de metas concluídas limpo!');
    }
  };

  return (
    <div className="app">
      <ThemeToggle theme={theme} setTheme={setTheme} />
      
      <div className="container">
        <header className="header">
          <div className="level-badge" onClick={() => setShowProgressModal(true)} style={{ cursor: 'pointer' }}>
            <div className="level-circle" style={{ background: `linear-gradient(135deg, ${levelColors.primary}, ${levelColors.secondary})` }}>
              <Trophy size={24} />
              <span className="level-number">{level}</span>
            </div>
            <div className="level-info">
              <span className="level-text">Nível {level}</span>
              <div className="xp-bar">
                <div className="xp-fill" style={{ width: `${(xp / xpForNextLevel) * 100}%` }}></div>
              </div>
              <span className="xp-text">{xp} / {xpForNextLevel} XP</span>
            </div>
          </div>

          {currentStreak > 0 && (
            <div className="streak-card" style={{ 
              background: `linear-gradient(135deg, ${streakColors.primary}, ${streakColors.secondary})`,
              boxShadow: `${streakColors.glow}, var(--shadow-lg)`
            }}>
              <div className="streak-flame">
                <Flame size={40} className="flame-icon" />
                {streakProtection && (
                  <div className="streak-protection-shield">
                    <Shield size={20} className="shield-icon" />
                  </div>
                )}
              </div>
              <div className="streak-info">
                <div className="streak-label">{streakColors.name}</div>
                <div className="streak-value">{currentStreak} dia{currentStreak !== 1 ? 's' : ''}</div>
                <div className="streak-subtitle">
                  {streakProtection ? 'Sequência Protegida' : 'Sequência Atual'}
                </div>
              </div>
            </div>
          )}

          <div className="points-card">
            <Trophy size={32} className="trophy-icon" />
            <div>
              <div className="points-label">Total de Pontos</div>
              <div className="points-value">{points}</div>
            </div>
          </div>
        </header>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-value">{completedGoals}</div>
            <div className="stat-label">Metas Concluídas</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{activeDailyGoals.length + activeWeeklyGoals.length}</div>
            <div className="stat-label">Metas Ativas</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{achievements.length}</div>
            <div className="stat-label">Marcos Desbloqueados</div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="shop-button" onClick={() => setShowShop(!showShop)}>
            <ShoppingBag size={20} />
            {showShop ? 'Fechar Loja' : 'Abrir Loja'}
            <Sparkles size={16} />
          </button>
          <button className="inventory-button" onClick={() => setShowInventory(true)}>
            <Package size={20} />
            Inventário ({inventory.length})
          </button>
          <button className="cards-button" onClick={() => setShowCards(true)}>
            <Scroll size={20} />
            Cartas ({userCards.length})
          </button>

          <button className="bestiary-button" onClick={() => setShowBestiary(true)}>
            <BookOpen size={20} />
            Bestiário
          </button>

          <button className="achievements-button" onClick={() => setShowAchievementsModal(true)}>
            <Award size={20} />
            Marcos ({achievements.length})
          </button>
        </div>

        <div className={`affinity-slot-section ${affinitySlotGoal ? 'has-goal' : ''}`}>
          <div className="affinity-slot-header">
            <h3 className="affinity-slot-title"><Gem size={20} /> Slot de Afinidade</h3>
            <div className="affinity-slot-bonus">+50% XP Bônus</div>
          </div>
          {affinitySlotGoal ? (
            <div className="affinity-slot-content">
              <GoalCard
                goal={affinitySlotGoal}
                onComplete={(id) => completeGoal(id, affinitySlotGoal.type)}
                onDelete={(id) => {
                  deleteGoal(id, affinitySlotGoal.type);
                  setAffinitySlotGoal(null);
                }}
                isWeekly={affinitySlotGoal.type === 'weekly'}
              />
              <button 
                className="remove-affinity-btn"
                onClick={() => {
                  setAffinitySlotGoal(null);
                  showNotification('Slot de afinidade liberado!');
                }}
              >
                Remover do Slot
              </button>
            </div>
          ) : (
            <div 
              className={`affinity-slot-empty ${affinityDragOver ? 'drag-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setAffinityDragOver(true);
              }}
              onDragLeave={() => setAffinityDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setAffinityDragOver(false);
                const goalId = e.dataTransfer.getData('goalId');
                const goal = [...dailyGoals, ...weeklyGoals].find(g => g.id == goalId);
                if (goal && !goal.completed) {
                  setAffinitySlotGoal({ ...goal });
                  showNotification('✨ Meta adicionada ao Slot de Afinidade! +50% XP ao completar');
                }
              }}
            >
              <div className="empty-slot-icon"><Gem size={40} /></div>
              <p className="empty-slot-text">
                Arraste uma meta aqui para ativar o bônus de XP!
              </p>
              <p className="empty-slot-hint">
                Metas no slot ganham +50% XP ao serem concluídas
              </p>
            </div>
          )}
        </div>

        <Inventory 
          inventory={inventory}
          isOpen={showInventory}
          onClose={() => setShowInventory(false)}
        />

        <ChestModal
          isOpen={showChest}
          onClose={() => setShowChest(false)}
          chestType={chestType}
          cards={chestCards}
          onClaimCards={handleClaimChestCards}
        />

        <CardsModal
          isOpen={showCards}
          onClose={() => setShowCards(false)}
          cards={userCards}
          onUseCard={handleUseCard}
        />

        <ProgressModal
          isOpen={showProgressModal}
          onClose={() => setShowProgressModal(false)}
          level={level}
          xp={xp}
          xpForNextLevel={xpForNextLevel}
          chestsOpened={chestsOpened}
          maxStreak={maxStreak}
        />

        <AchievementsModal
          isOpen={showAchievementsModal}
          onClose={() => setShowAchievementsModal(false)}
          achievements={achievements}
          allAchievementDefs={getAllAchievementDefs(level, completedGoals, inventory, totalGoalsCreated, itemsUsed)}
          level={level}
          completedGoals={completedGoals}
          inventoryCount={inventory.length}
          onClaimReward={claimAchievement}
        />

        <BestiaryModal
          isOpen={showBestiary}
          onClose={() => setShowBestiary(false)}
          allCards={getCardDefinitions()}
          discoveredCards={getDiscoveredCards()}
        />

        {showShop && (
          <Shop 
            items={shopItems} 
            points={points} 
            onBuy={buyItem}
            inventory={inventory}
          />
        )}

        <div className="goal-section">
          <h2 className="section-title">Nova Meta</h2>
          <div className="goal-type-tabs">
            <button 
              className={`tab ${goalType === 'daily' ? 'active' : ''}`}
              onClick={() => setGoalType('daily')}
            >
              Diária (10 pts)
            </button>
            <button 
              className={`tab ${goalType === 'weekly' ? 'active' : ''}`}
              onClick={() => setGoalType('weekly')}
            >
              Semanal (50 pts)
            </button>
          </div>
          <div className="goal-input-group">
            <input
              type="text"
              className="input goal-input"
              placeholder={goalType === 'daily' ? 'Ex: Fazer exercícios hoje' : 'Ex: Fazer exercícios 3x na semana'}
              value={newGoalText}
              onChange={(e) => setNewGoalText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addGoal()}
            />
            <button className="btn btn-primary" onClick={addGoal}>
              <Plus size={20} />
              Adicionar {goalType === 'daily' ? 'Diária' : 'Semanal'}
            </button>
          </div>
        </div>

        <div className="goals-list">
          <h2 className="section-title">Metas Diárias{cardSelectMode && ' - Selecione uma meta'}</h2>
          {activeDailyGoals.length === 0 ? (
            <div className="empty-state">
              <Trophy size={48} className="empty-icon" />
              <p>Nenhuma meta diária. Adicione uma para começar!</p>
            </div>
          ) : (
            <div className="goals-grid">
              {activeDailyGoals.map(goal => (
                <div
                  key={goal.id}
                  onClick={() => cardSelectMode && cardSelectMode !== 'multiple' && handleGoalSelect(goal)}
                  style={{ cursor: cardSelectMode && cardSelectMode !== 'multiple' ? 'pointer' : 'default' }}
                >
                  <GoalCard
                    goal={goal}
                    onComplete={(id) => completeGoal(id, 'daily')}
                    onDelete={(id) => deleteGoal(id, 'daily')}
                    onItemUse={useItemOnGoal}
                    sageSelectMode={cardSelectMode === 'multiple' || cardSelectMode === 'crimson'}
                    isSelected={selectedGoals.some(g => g.id === goal.id)}
                    onGoalClick={handleGoalSelect}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="goals-list">
          <h2 className="section-title">Metas Semanais</h2>
          {activeWeeklyGoals.length === 0 ? (
            <div className="empty-state">
              <Trophy size={48} className="empty-icon" />
              <p>Nenhuma meta semanal. Adicione uma para começar!</p>
            </div>
          ) : (
            <div className="goals-grid">
              {activeWeeklyGoals.map(goal => (
                <div
                  key={goal.id}
                  onClick={() => cardSelectMode === 'weekly' && handleGoalSelect(goal)}
                  style={{ cursor: cardSelectMode === 'weekly' ? 'pointer' : 'default' }}
                >
                  <GoalCard
                    goal={goal}
                    onComplete={(id) => completeGoal(id, 'weekly')}
                    onDelete={(id) => deleteGoal(id, 'weekly')}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {specialGoals.filter(g => !g.completed).length > 0 && (
          <div className="goals-list">
            <h2 className="section-title">✨ Metas Especiais</h2>
            <div className="goals-grid">
              {specialGoals.filter(g => !g.completed).map(goal => (
                <SpecialGoalCard
                  key={goal.id}
                  goal={goal}
                  onComplete={completeSpecialGoal}
                  onDelete={deleteSpecialGoal}
                  onEdit={editSpecialGoal}
                />
              ))}
            </div>
          </div>
        )}

        {allGoals.filter(g => g.completed).length > 0 && (
          <div className="completed-section">
            <div className="completed-header">
              <h3 className="section-title">Metas Concluídas</h3>
              <button className="clear-completed-btn" onClick={clearCompletedGoals}>
                <X size={16} />
                Limpar Histórico
              </button>
            </div>
            <div className="completed-list">
              {allGoals.filter(g => g.completed).map(goal => (
                <div key={goal.id} className="completed-item">
                  <Check size={20} className="check-icon" />
                  <span>{goal.text}</span>
                  <span className="completed-type">{goal.type === 'daily' ? 'Diária' : 'Semanal'}</span>
                  <span className="completed-points">+{goal.boostedPoints || goal.points} pts</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="reset-section">
          <button 
            className="reset-button"
            onClick={() => {
              if (window.confirm('⚠️ Tem certeza que deseja resetar TUDO? Isso vai apagar seu nível, marcos, metas, inventário e todos os seus dados. Esta ação não pode ser desfeita!')) {
                localStorage.clear();
                window.location.reload();
              }
            }}
          >
            <X size={20} />
            Resetar Tudo
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
