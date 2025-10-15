import { useState, useEffect } from 'react';
import { Check, Trash2, Calendar, CalendarClock, Clock } from 'lucide-react';
import './GoalCard.css';

function GoalCard({ goal, onComplete, onDelete, onItemUse, sageSelectMode, isSelected, onGoalClick }) {
  const isWeekly = goal.type === 'weekly';
  const [timeLeft, setTimeLeft] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      let targetDate;

      if (isWeekly) {
        targetDate = new Date(now);
        const daysUntilSunday = (7 - now.getDay()) % 7;
        if (daysUntilSunday > 0) {
          targetDate.setDate(now.getDate() + daysUntilSunday);
        }
        targetDate.setHours(23, 59, 59, 999);
      } else {
        targetDate = new Date(now);
        targetDate.setHours(23, 59, 59, 999);
        
        if (goal.timeBonus) {
          targetDate.setHours(targetDate.getHours() + goal.timeBonus);
        }
      }

      const diff = targetDate - now;
      
      if (diff <= 0) {
        setTimeLeft('Expirando...');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (isWeekly && days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${hours}h ${minutes}m`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);

    return () => clearInterval(interval);
  }, [isWeekly, goal.timeBonus]);

  const handleDragOver = (e) => {
    if (!isWeekly) {
      e.preventDefault();
      setIsDragOver(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (!isWeekly && onItemUse) {
      const itemIndex = parseInt(e.dataTransfer.getData('itemIndex'));
      const itemData = JSON.parse(e.dataTransfer.getData('itemData'));
      onItemUse(goal.id, itemIndex, itemData);
    }
  };

  const boostedPoints = goal.boostedPoints || goal.points;
  const timeBonus = goal.timeBonus || 0;
  const isBoost = goal.boostedPoints && goal.boostedPoints > goal.points;
  const baseXP = isWeekly ? 200 : 50;
  const bonusXP = goal.bonusXP || 0;
  const xpAmount = goal.sageBoost ? Math.floor(baseXP * 1.5) + bonusXP : baseXP + bonusXP;
  const hidePoints = goal.arcaneBoost;

  return (
    <div 
      draggable={!goal.completed}
      onDragStart={(e) => {
        if (!goal.completed) {
          e.dataTransfer.setData('goalId', goal.id);
        }
      }}
      className={`goal-card ${isWeekly ? 'weekly-goal' : 'daily-goal'} ${isDragOver ? 'drag-over' : ''} ${isBoost && !goal.golden && !goal.thornActive && !goal.shadowFlameActive && !goal.crimsonBoost ? 'boosted' : ''} ${goal.golden ? 'golden-goal' : ''} ${goal.thornActive ? 'thorn-goal' : ''} ${goal.frozenDeadline ? 'frozen-goal' : ''} ${goal.shadowFlameActive ? 'shadow-flame-goal' : ''} ${goal.crimsonBoost ? 'crimson-goal' : ''} ${goal.affinitySlot ? 'affinity-slot active' : ''} ${sageSelectMode ? 'sage-selectable' : ''} ${isSelected ? 'sage-selected' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => sageSelectMode && onGoalClick && onGoalClick(goal)}
    >
      <div className="goal-header">
        <h3 className="goal-text">{goal.text}</h3>
        <div className="goal-actions">
          <button 
            className="action-btn complete-btn" 
            onClick={() => onComplete(goal.id)}
            title="Concluir"
          >
            <Check size={18} />
          </button>
          <button 
            className="action-btn delete-btn" 
            onClick={() => onDelete(goal.id)}
            title="Excluir"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="goal-timer">
        <Clock size={14} />
        <span>{timeLeft}</span>
        {timeBonus > 0 && (
          <span className="time-bonus">+{timeBonus}h</span>
        )}
      </div>
      
      <div className="goal-footer">
        <div className="goal-type">
          {isWeekly ? <CalendarClock size={14} /> : <Calendar size={14} />}
          <span>{isWeekly ? 'Semanal' : 'Diária'}</span>
        </div>
        <div className="goal-rewards">
          <div className="goal-points">
            {!hidePoints && isBoost && <span className="original-points">+{goal.points} pts</span>}
            <span className={isBoost ? 'boosted-points' : ''}>{hidePoints ? '??? pts' : `+${boostedPoints} pts`}</span>
          </div>
          <div className="goal-xp">
            <span className={goal.sageBoost || bonusXP > 0 ? 'boosted-xp' : ''}>+{xpAmount} XP</span>
            {goal.sageBoost && <span className="sage-boost-badge">📚</span>}
          </div>
        </div>
      </div>
      {goal.usedItem && (
        <div className="used-item-badge" style={{ borderColor: goal.usedItem.rarityColor }}>
          <span className="item-badge-icon" style={{ color: goal.usedItem.rarityColor }}>⚡</span>
          {goal.usedItem.name} - +{timeBonus}h de tempo
        </div>
      )}
    </div>
  );
}

export default GoalCard;
