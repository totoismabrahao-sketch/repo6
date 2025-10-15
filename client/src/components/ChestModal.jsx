import { useState } from 'react';
import { X, Gift, Sparkles, ShoppingBag, Bird, Sunrise, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon, CircleDot, Snowflake, Circle } from 'lucide-react';
import './ChestModal.css';

const iconMap = {
  ShoppingBag, Bird, Sunrise, Sparkles, CircleDot, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon, Snowflake, Circle
};

const CardIcon = ({ iconName, size = 64 }) => {
  const Icon = iconMap[iconName];
  return Icon ? <Icon size={size} /> : <Sparkles size={size} />;
};

function ChestModal({ isOpen, onClose, chestType, cards, onClaimCards }) {
  const [revealed, setRevealed] = useState(false);

  if (!isOpen) return null;

  const handleOpenChest = () => {
    setRevealed(true);
  };

  const handleClaim = () => {
    onClaimCards(cards);
    setRevealed(false);
    onClose();
  };

  const chestTitle = chestType === 'daily' ? 'Baú Diário' : 'Baú de Nível';
  const chestSubtitle = chestType === 'daily' 
    ? 'Abra seu baú diário e ganhe cartas!' 
    : 'Você subiu de nível! Ganhe cartas de recompensa!';

  return (
    <div className="chest-modal-overlay">
      <div className="chest-modal" onClick={(e) => e.stopPropagation()}>

        {!revealed ? (
          <div className="chest-unopened">
            <div className="chest-icon-wrapper">
              <Gift size={120} className="chest-icon" />
              <Sparkles size={40} className="chest-sparkle chest-sparkle-1" />
              <Sparkles size={30} className="chest-sparkle chest-sparkle-2" />
              <Sparkles size={35} className="chest-sparkle chest-sparkle-3" />
            </div>
            <h2 className="chest-title">{chestTitle}</h2>
            <p className="chest-subtitle">{chestSubtitle}</p>
            <button className="chest-open-btn" onClick={handleOpenChest}>
              <Gift size={20} />
              Abrir Baú
            </button>
          </div>
        ) : (
          <div className="chest-revealed">
            <h2 className="chest-title">Cartas Obtidas!</h2>
            <div className="cards-grid">
              {cards.map((card, index) => (
                <div 
                  key={index} 
                  className={`card-reveal ${card.rarity === 'Lendário' ? 'legendary-card' : ''}`}
                  style={{ 
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <div className="card-border" style={{ borderColor: card.rarityColor }}>
                    <div className="card-rarity-badge" style={{ backgroundColor: card.rarityColor }}>
                      {card.rarity}
                    </div>
                    <div className="card-icon-container" style={{ color: card.rarityColor }}>
                      <CardIcon iconName={card.icon} size={72} />
                    </div>
                    <h3 className="card-name">{card.name}</h3>
                    <p className="card-description">{card.description}</p>
                    <div className="card-shine"></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="chest-claim-btn" onClick={handleClaim}>
              <Sparkles size={20} />
              Coletar Cartas
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChestModal;
