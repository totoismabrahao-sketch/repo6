import { X, Award, Lock, Trophy, Gift } from 'lucide-react';
import './AchievementsModal.css';

function AchievementsModal({ isOpen, onClose, achievements, allAchievementDefs, level, completedGoals, inventoryCount, onClaimReward }) {
  if (!isOpen) return null;

  const unlockedIds = new Set(achievements.map(a => a.id));
  
  const achievementsWithStatus = allAchievementDefs.map(def => {
    const unlocked = achievements.find(a => a.id === def.id);
    const progress = def.check() ? 100 : 0;
    
    return {
      ...def,
      unlocked: !!unlocked,
      unlockedAt: unlocked?.unlockedAt,
      claimed: unlocked?.claimed || false,
      progress
    };
  });

  const unlockedAchievements = achievementsWithStatus.filter(a => a.unlocked);
  const unclaimedAchievements = unlockedAchievements.filter(a => !a.claimed);
  const claimedAchievements = unlockedAchievements.filter(a => a.claimed);
  const lockedAchievements = achievementsWithStatus.filter(a => !a.unlocked);

  const tierCounts = {
    bronze: unlockedAchievements.filter(a => a.tier === 'bronze').length,
    prata: unlockedAchievements.filter(a => a.tier === 'prata').length,
    ouro: unlockedAchievements.filter(a => a.tier === 'ouro').length,
  };

  return (
    <div className="achievements-modal-overlay" onClick={onClose}>
      <div className="achievements-modal" onClick={(e) => e.stopPropagation()}>
        <div className="achievements-header">
          <div className="achievements-header-content">
            <Award size={28} className="achievements-icon" />
            <div>
              <h2 className="achievements-modal-title">Marcos e Conquistas</h2>
              <p className="achievements-subtitle">{achievements.length} de {allAchievementDefs.length} desbloqueados</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="tier-stats-row">
          <div className="tier-stat-item tier-bronze">
            <Trophy size={20} />
            <span>{tierCounts.bronze} Bronze</span>
          </div>
          <div className="tier-stat-item tier-prata">
            <Trophy size={20} />
            <span>{tierCounts.prata} Prata</span>
          </div>
          <div className="tier-stat-item tier-ouro">
            <Trophy size={20} />
            <span>{tierCounts.ouro} Ouro</span>
          </div>
        </div>

        <div className="achievements-content">
          {unclaimedAchievements.length > 0 && (
            <div className="achievements-section">
              <h3 className="section-title-achievements unclaimed-title">
                <Gift size={24} />
                Recompensas Disponíveis ({unclaimedAchievements.length})
              </h3>
              <div className="achievements-grid">
                {unclaimedAchievements.map((ach) => (
                  <div key={ach.id} className={`achievement-card-modal unlocked unclaimed tier-${ach.tier}`}>
                    <div className="achievement-tier-badge">{ach.tier.toUpperCase()}</div>
                    <div className="achievement-icon-modal pulse">
                      <Gift size={32} />
                    </div>
                    <h3 className="achievement-name-modal">{ach.name}</h3>
                    <p className="achievement-desc-modal">{ach.description}</p>
                    <div className="achievement-rewards">
                      <span className="reward-badge">+{ach.xp} XP</span>
                      <span className="reward-badge">+{ach.points} pts</span>
                    </div>
                    {ach.unlockedAt && (
                      <p className="achievement-date">
                        Desbloqueado em {new Date(ach.unlockedAt).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                    <button 
                      className="claim-reward-btn"
                      onClick={() => onClaimReward(ach.id)}
                    >
                      <Gift size={18} />
                      Coletar Recompensa
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {claimedAchievements.length > 0 && (
            <div className="achievements-section">
              <h3 className="section-title-achievements">Coletados ({claimedAchievements.length})</h3>
              <div className="achievements-grid">
                {claimedAchievements.map((ach) => (
                  <div key={ach.id} className={`achievement-card-modal unlocked claimed tier-${ach.tier}`}>
                    <div className="achievement-tier-badge">{ach.tier.toUpperCase()}</div>
                    <div className="achievement-icon-modal">
                      <Award size={32} />
                    </div>
                    <h3 className="achievement-name-modal">{ach.name}</h3>
                    <p className="achievement-desc-modal">{ach.description}</p>
                    <div className="achievement-rewards">
                      <span className="reward-badge">+{ach.xp} XP</span>
                      <span className="reward-badge">+{ach.points} pts</span>
                    </div>
                    {ach.unlockedAt && (
                      <p className="achievement-date">
                        Desbloqueado em {new Date(ach.unlockedAt).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {lockedAchievements.length > 0 && (
            <div className="achievements-section">
              <h3 className="section-title-achievements">Bloqueados ({lockedAchievements.length})</h3>
              <div className="achievements-grid">
                {lockedAchievements.map((ach) => (
                  <div key={ach.id} className={`achievement-card-modal locked tier-${ach.tier}`}>
                    <div className="achievement-tier-badge">{ach.tier.toUpperCase()}</div>
                    <div className="achievement-icon-modal locked-icon">
                      <Lock size={32} />
                    </div>
                    <h3 className="achievement-name-modal">{ach.name}</h3>
                    <p className="achievement-desc-modal">{ach.description}</p>
                    <div className="achievement-rewards">
                      <span className="reward-badge">+{ach.xp} XP</span>
                      <span className="reward-badge">+{ach.points} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AchievementsModal;
