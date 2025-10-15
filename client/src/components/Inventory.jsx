import { useState } from 'react';
import { X, Package, Wand2, Wine, Watch, Footprints, Sword, Shield, Gem, Circle, Crown, ShieldCheck, Hand, Wand, Target, Axe } from 'lucide-react';
import './Inventory.css';

const iconMap = {
  Wand2, Wine, Watch, Footprints, Sword, Shield, Gem, Circle, Crown, ShieldCheck, Hand, Wand, Target, Axe
};

const ItemIcon = ({ iconName, size = 32 }) => {
  const Icon = iconMap[iconName];
  return Icon ? <Icon size={size} /> : <Package size={size} />;
};

function Inventory({ inventory, isOpen, onClose }) {
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const rarityCount = inventory.reduce((acc, item) => {
    acc[item.rarity] = (acc[item.rarity] || 0) + 1;
    return acc;
  }, {});

  const handleDragStart = (e, item, index) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('itemIndex', index);
    e.dataTransfer.setData('itemData', JSON.stringify(item));
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setTimeout(() => {
      setIsDragging(false);
    }, 100);
  };

  return (
    <div className={`inventory-modal-overlay ${isDragging ? 'dragging' : ''}`} onClick={onClose}>
      <div className="inventory-modal" onClick={(e) => e.stopPropagation()}>
        <div className="inventory-header">
          <div className="inventory-header-content">
            <Package size={28} />
            <div>
              <h2 className="inventory-modal-title">Meu Inventário</h2>
              <p className="inventory-subtitle">{inventory.length} itens coletados</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {inventory.length === 0 ? (
          <div className="empty-inventory">
            <Package size={64} className="empty-icon" />
            <p>Seu inventário está vazio</p>
            <p className="empty-subtitle">Compre itens na loja para começar sua coleção!</p>
          </div>
        ) : (
          <>
            <div className="rarity-stats">
              {Object.entries(rarityCount).map(([rarity, count]) => (
                <div key={rarity} className="rarity-stat">
                  <span className="rarity-stat-label">{rarity}:</span>
                  <span className="rarity-stat-count">{count}</span>
                </div>
              ))}
            </div>

            <div className="inventory-modal-grid">
              {inventory.map((item, index) => (
                <div 
                  key={index} 
                  className={`inventory-modal-item ${item.rarity === 'Lendário' ? 'legendary-item' : ''}`}
                  style={{ borderColor: item.rarityColor }}
                  draggable="true"
                  onDragStart={(e) => handleDragStart(e, item, index)}
                  onDragEnd={handleDragEnd}
                >
                  <div className="inventory-modal-item-icon" style={{ color: item.rarityColor }}>
                    <ItemIcon iconName={item.icon} size={48} />
                  </div>
                  <div className="inventory-modal-item-rarity" style={{ backgroundColor: item.rarityColor }}>
                    {item.rarity}
                  </div>
                  <h3 className="inventory-modal-item-name">{item.name}</h3>
                  <p className="inventory-modal-item-date">
                    Adquirido em {new Date(item.purchasedAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Inventory;
