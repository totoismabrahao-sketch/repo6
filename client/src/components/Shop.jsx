import { useState, useEffect } from 'react';
import { ShoppingCart, Package, Wand2, Wine, Watch, Footprints, Sword, Shield, Gem, Circle, Crown, ShieldCheck, Hand, Wand, Target, Axe, Clock } from 'lucide-react';
import './Shop.css';

const iconMap = {
  Wand2, Wine, Watch, Footprints, Sword, Shield, Gem, Circle, Crown, ShieldCheck, Hand, Wand, Target, Axe
};

const ItemIcon = ({ iconName, size = 32 }) => {
  const Icon = iconMap[iconName];
  return Icon ? <Icon size={size} /> : <Package size={size} />;
};

function Shop({ items, points, onBuy, inventory }) {
  const [timeUntilRefresh, setTimeUntilRefresh] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      
      const diff = tomorrow - now;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeUntilRefresh(`${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h2 className="shop-title">
          <ShoppingCart size={24} />
          Loja Diária de Itens
        </h2>
        <p className="shop-subtitle">Novos itens todo dia! Use seus pontos para comprar itens exclusivos.</p>
        <div className="shop-timer">
          <Clock size={18} />
          <span>Troca de itens em: <strong>{timeUntilRefresh}</strong></span>
        </div>
      </div>

      <div className="shop-grid">
        {items.map(item => (
          <div key={item.id} className={`shop-item ${item.rarity === 'Lendário' ? 'legendary-item' : ''}`}>
            <div className="item-icon-wrapper" style={{ color: item.rarityColor }}>
              <ItemIcon iconName={item.icon} size={40} />
            </div>
            <div className="item-rarity" style={{ borderColor: item.rarityColor }}>
              <span style={{ color: item.rarityColor }}>{item.rarity}</span>
            </div>
            <h3 className="item-name">{item.name}</h3>
            <p className="item-description">{item.description}</p>
            <div className="item-footer">
              <div className="item-price">
                <span className="price-value">{item.price}</span>
                <span className="price-label">pontos</span>
              </div>
              <button
                className={`buy-btn ${points < item.price || item.stock === 0 ? 'disabled' : ''}`}
                onClick={() => onBuy(item)}
                disabled={points < item.price || item.stock === 0}
              >
                {item.stock === 0 ? 'Esgotado' : 'Comprar'}
              </button>
            </div>
            {item.stock > 0 && item.stock <= 2 && (
              <div className="stock-warning">Apenas {item.stock} restante(s)!</div>
            )}
          </div>
        ))}
      </div>

      {inventory.length > 0 && (
        <div className="inventory-section">
          <h3 className="inventory-title">
            <Package size={20} />
            Meu Inventário ({inventory.length} itens)
          </h3>
          <div className="inventory-grid">
            {inventory.map((item, index) => (
              <div key={index} className="inventory-item" style={{ borderColor: item.rarityColor }}>
                <div className="inventory-item-icon" style={{ color: item.rarityColor }}>
                  <ItemIcon iconName={item.icon} size={24} />
                </div>
                <span className="inventory-item-name">{item.name}</span>
                <span className="inventory-item-rarity" style={{ color: item.rarityColor }}>
                  {item.rarity}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Shop;
