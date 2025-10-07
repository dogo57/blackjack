// src/components/Shop.js

// Apenas 'useState' é necessário agora. 'useEffect' foi removido da importação.
import React, { useState } from 'react';
import './Shop.css';

// Componente para um único item na loja
const ShopItem = ({ item, onPurchase, money }) => {
  const canAfford = money >= item.price;
  
  return (
    <div 
      className={`shop-item ${!canAfford ? 'disabled' : ''}`}
      onClick={() => canAfford && onPurchase(item.id)}
    >
      <h3 className="item-name">{item.name}</h3>
      <p className="item-description">{item.description}</p>
      <div className="item-price">${item.price}</div>
    </div>
  );
};

const Shop = ({ money, onPurchaseItem, onAdvance, isOpen, itemsForSale }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    // Espera a animação de saída terminar antes de chamar a função de avanço
    setTimeout(onAdvance, 400); // A duração deve corresponder à animação 'slideDown'
  };

  if (!isOpen) {
    return null;
  }
  
  const shopPanelClass = `shop-panel ${isClosing ? 'closing' : 'open'}`;

  return (
    <div className="shop-overlay">
      <div className={shopPanelClass}>
        <div className="shop-header">
          <h2>Loja</h2>
          <div className="player-money">Dinheiro: ${money}</div>
        </div>
        
        <div className="shop-grid">
          {itemsForSale.map(item => (
            <ShopItem 
              key={item.id}
              item={item}
              money={money}
              onPurchase={onPurchaseItem}
            />
          ))}
        </div>

        <div className="shop-footer">
          <button className="continue-button" onClick={handleClose}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shop;