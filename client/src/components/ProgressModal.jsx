import { X, Trophy, Star, TrendingUp, Flame, Gift } from 'lucide-react';
import './ProgressModal.css';

function ProgressModal({ isOpen, onClose, level, xp, xpForNextLevel, maxStreak, chestsOpened }) {
  if (!isOpen) return null;

  const progress = (xp / xpForNextLevel) * 100;
  const xpNeeded = xpForNextLevel - xp;

  return (
    <div className="progress-modal-overlay" onClick={onClose}>
      <div className="progress-modal" onClick={(e) => e.stopPropagation()}>
        <div className="progress-header">
          <div className="progress-header-content">
            <Trophy size={28} className="progress-trophy" />
            <div>
              <h2 className="progress-modal-title">Progressão de Nível</h2>
              <p className="progress-subtitle">Continue completando metas e marcos!</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="progress-content">
          <div className="level-display">
            <div className="level-circle-large">
              <Trophy size={48} />
              <span className="level-number-large">{level}</span>
            </div>
            <div className="level-info-large">
              <h3>Nível Atual: {level}</h3>
              <p className="level-desc">Próximo nível: {level + 1}</p>
            </div>
          </div>

          <div className="xp-progress-section">
            <div className="xp-stats">
              <div className="xp-stat">
                <Star size={20} className="xp-icon" />
                <div>
                  <div className="xp-stat-value">{xp} XP</div>
                  <div className="xp-stat-label">XP Atual</div>
                </div>
              </div>
              <div className="xp-stat">
                <TrendingUp size={20} className="xp-icon" />
                <div>
                  <div className="xp-stat-value">{xpNeeded} XP</div>
                  <div className="xp-stat-label">Para Próximo Nível</div>
                </div>
              </div>
              {maxStreak > 0 && (
                <div className="xp-stat streak-stat">
                  <Flame size={20} className="xp-icon flame" />
                  <div>
                    <div className="xp-stat-value">{maxStreak} dia{maxStreak !== 1 ? 's' : ''}</div>
                    <div className="xp-stat-label">Sequência Máxima</div>
                  </div>
                </div>
              )}
              <div className="xp-stat">
                <Gift size={20} className="xp-icon" />
                <div>
                  <div className="xp-stat-value">{chestsOpened || 0}</div>
                  <div className="xp-stat-label">Baús Abertos</div>
                </div>
              </div>
            </div>

            <div className="xp-bar-container">
              <div className="xp-bar-large">
                <div className="xp-fill-large" style={{ width: `${progress}%` }}>
                  <span className="xp-percentage">{Math.round(progress)}%</span>
                </div>
              </div>
              <div className="xp-text-large">
                {xp} / {xpForNextLevel} XP
              </div>
            </div>
          </div>

          <div className="xp-tips">
            <h4>Como ganhar XP:</h4>
            <ul>
              <li>✅ Complete metas diárias (+25 XP)</li>
              <li>✅ Complete metas semanais (+100 XP)</li>
              <li>🏆 Desbloqueie marcos (varia por marco)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressModal;
