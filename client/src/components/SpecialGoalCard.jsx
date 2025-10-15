import { useState, useEffect } from 'react';
import { Check, Trash2, Edit2, Save, X } from 'lucide-react';
import './SpecialGoalCard.css';

function SpecialGoalCard({ goal, onComplete, onDelete, onEdit }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(goal.text);
  
  const getGoalStyle = () => {
    if (goal.type === 'shadow') {
      return {
        borderColor: '#9333ea',
        background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(107, 33, 168, 0.05))',
        badgeColor: 'linear-gradient(135deg, #6b21a8, #9333ea)',
        badgeText: 'Meta Sombria'
      };
    } else if (goal.golden) {
      return {
        borderColor: '#fbbf24',
        background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.05))',
        badgeColor: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
        badgeText: '✨ Meta Dourada'
      };
    } else if (goal.surpriseGoal) {
      return {
        borderColor: '#ec4899',
        background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(219, 39, 119, 0.05))',
        badgeColor: 'linear-gradient(135deg, #db2777, #ec4899)',
        badgeText: 'Meta Surpresa'
      };
    } else {
      return {
        borderColor: '#10b981',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.05))',
        badgeColor: 'linear-gradient(135deg, #10b981, #059669)',
        badgeText: 'Meta Verde'
      };
    }
  };
  
  const goalStyle = getGoalStyle();

  useEffect(() => {
    const updateTimer = () => {
      const createdDate = new Date(goal.createdAt);
      const targetDate = new Date(createdDate);
      targetDate.setDate(createdDate.getDate() + 2);
      targetDate.setHours(23, 59, 59, 999);

      const now = new Date();
      const diff = targetDate - now;
      
      if (diff <= 0) {
        setTimeLeft('Expirado');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${hours}h ${minutes}m`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);

    return () => clearInterval(interval);
  }, [goal.createdAt]);

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(goal.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(goal.text);
    setIsEditing(false);
  };

  return (
    <div className="special-goal-card" style={{
      borderColor: goalStyle.borderColor,
      background: goalStyle.background
    }}>
      <div className="special-goal-header">
        {isEditing ? (
          <input
            type="text"
            className="special-goal-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
        ) : (
          <h3 className="special-goal-text">{goal.text}</h3>
        )}
        <div className="special-goal-actions">
          {isEditing ? (
            <>
              <button 
                className="special-action-btn save-btn" 
                onClick={handleSaveEdit}
                title="Salvar"
              >
                <Save size={18} />
              </button>
              <button 
                className="special-action-btn cancel-btn" 
                onClick={handleCancelEdit}
                title="Cancelar"
              >
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <button 
                className="special-action-btn edit-btn" 
                onClick={() => setIsEditing(true)}
                title="Editar"
              >
                <Edit2 size={18} />
              </button>
              <button 
                className="special-action-btn complete-btn" 
                onClick={() => onComplete(goal.id)}
                title="Concluir"
              >
                <Check size={18} />
              </button>
              <button 
                className="special-action-btn delete-btn" 
                onClick={() => onDelete(goal.id)}
                title="Excluir (-50 pts)"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="special-goal-footer">
        <div className="special-goal-timer">
          <span className="timer-label">Prazo:</span>
          <span className="timer-value">{timeLeft}</span>
        </div>
        <div className="special-goal-rewards">
          <div className="special-goal-points">
            <span>+{goal.points} pts</span>
          </div>
          <div className="special-goal-xp">
            <span>+300 XP</span>
          </div>
        </div>
      </div>
      <div className="special-goal-badge" style={{
        background: goalStyle.badgeColor,
        color: 'white'
      }}>
        {goalStyle.badgeText}
      </div>
    </div>
  );
}

export default SpecialGoalCard;
