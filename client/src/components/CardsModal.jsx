import { X, Sparkles, ShoppingBag, Bird, Sunrise, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon, CircleDot } from 'lucide-react';
import './CardsModal.css';

const iconMap = {
  ShoppingBag, Bird, Sunrise, Sparkles, CircleDot, Clock, Trees, Crown, Drama, BookOpen, Flame, Shield, Moon
};

const CardIcon = ({ iconName, size = 48 }) => {
  const Icon = iconMap[iconName];
  return Icon ? <Icon size={size} /> : <Sparkles size={size} />;
};

function CardsModal({ isOpen, onClose, cards, onUseCard }) {
  if (!isOpen) return null;

  return (
    <div className="cards-modal-overlay" onClick={onClose}>
      <div className="cards-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cards-modal-header">
          <div className="cards-header-content">
            <Sparkles size={28} />
            <div>
              <h2 className="cards-modal-title">Minhas Cartas</h2>
              <p className="cards-subtitle">{cards.length} cartas disponíveis</p>
            </div>
          </div>
          <button className="cards-close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {cards.length === 0 ? (
          <div className="empty-cards">
            <Sparkles size={64} className="empty-cards-icon" />
            <p>Você não possui cartas</p>
            <p className="empty-cards-subtitle">Abra baús para obter cartas poderosas!</p>
          </div>
        ) : (
          <div className="cards-grid">
            {cards.map((card) => (
              <div 
                key={card.instanceId}
                className={`card-item ${card.rarity === 'Lendário' ? 'legendary-card-item' : ''}`}
              >
                <div className="card-item-border" style={{ borderColor: card.rarityColor }}>
                  <div className="card-item-rarity" style={{ backgroundColor: card.rarityColor }}>
                    {card.rarity}
                  </div>
                  <div className="card-item-icon" style={{ color: card.rarityColor }}>
                    <CardIcon iconName={card.icon} size={56} />
                  </div>
                  <h3 className="card-item-name">{card.name}</h3>
                  <p className="card-item-description">{card.description}</p>
                  <button 
                    className="use-card-btn"
                    onClick={() => onUseCard(card)}
                    style={{ 
                      background: `linear-gradient(135deg, ${card.rarityColor}, ${card.rarityColor}dd)` 
                    }}
                  >
                    <Sparkles size={16} />
                    Usar Carta
                  </button>
                  <p className="card-obtained-date">
                    Obtida em {new Date(card.obtainedAt).toLocaleDateString('pt-BR')}
                  </p>
                  <div className="card-item-shine"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CardsModal;
