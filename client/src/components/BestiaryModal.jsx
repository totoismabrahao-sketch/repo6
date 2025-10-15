import { X, Lock, Sparkles, ShoppingBag, Bird, Sunrise, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon, CircleDot, Snowflake, Circle, Repeat, Shuffle, User } from 'lucide-react';
import './BestiaryModal.css';

const iconMap = {
  ShoppingBag, Bird, Sunrise, Sparkles, CircleDot, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon, Snowflake, Circle, Repeat, Shuffle, User
};

const CardIcon = ({ iconName, size = 48 }) => {
  const Icon = iconMap[iconName];
  return Icon ? <Icon size={size} /> : <Sparkles size={size} />;
};

function BestiaryModal({ isOpen, onClose, allCards, discoveredCards }) {
  if (!isOpen) return null;

  const discoveredIds = new Set(discoveredCards);
  
  const cardsByRarity = {
    'Temporal': allCards.filter(c => c.rarity === 'Temporal'),
    'Divino': allCards.filter(c => c.rarity === 'Divino'),
    'Celestial': allCards.filter(c => c.rarity === 'Celestial'),
    'Místico': allCards.filter(c => c.rarity === 'Místico'),
    'Encantado': allCards.filter(c => c.rarity === 'Encantado')
  };

  const totalCards = allCards.length;
  const totalDiscovered = discoveredIds.size;
  const progressPercent = (totalDiscovered / totalCards) * 100;

  return (
    <div className="bestiary-modal-overlay" onClick={onClose}>
      <div className="bestiary-modal" onClick={(e) => e.stopPropagation()}>
        <div className="bestiary-header">
          <div>
            <h2 className="bestiary-title">📖 Bestiário de Cartas</h2>
            <p className="bestiary-subtitle">
              {totalDiscovered} de {totalCards} cartas descobertas ({Math.round(progressPercent)}%)
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="bestiary-progress-bar">
          <div className="bestiary-progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>

        <div className="bestiary-content">
          {Object.entries(cardsByRarity).map(([rarity, cards]) => (
            cards.length > 0 && (
              <div key={rarity} className="bestiary-rarity-section">
                <h3 className="bestiary-rarity-title">{rarity}</h3>
                <div className="bestiary-cards-grid">
                  {cards.map((card) => {
                    const isDiscovered = discoveredIds.has(card.id);
                    return (
                      <div 
                        key={card.id} 
                        className={`bestiary-card ${isDiscovered ? 'discovered' : 'locked'}`}
                        style={{ borderColor: isDiscovered ? card.rarityColor : '#64748b' }}
                      >
                        {isDiscovered ? (
                          <>
                            <div 
                              className="bestiary-card-icon" 
                              style={{ color: card.rarityColor }}
                            >
                              <CardIcon iconName={card.icon} size={40} />
                            </div>
                            <h4 className="bestiary-card-name">{card.name}</h4>
                            <p className="bestiary-card-desc">{card.description}</p>
                            <div 
                              className="bestiary-card-rarity"
                              style={{ backgroundColor: card.rarityColor }}
                            >
                              {card.rarity}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="bestiary-card-icon locked-icon">
                              <Lock size={40} />
                            </div>
                            <h4 className="bestiary-card-name">???</h4>
                            <p className="bestiary-card-desc">Carta ainda não descoberta</p>
                            <div className="bestiary-card-rarity locked-rarity">
                              {rarity}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

export default BestiaryModal;
