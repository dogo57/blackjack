// src/components/JokerSlot.js

import React, { useState, useRef } from 'react';
import { JokerDisplay, JokerTooltip } from './Joker';

const JokerSlot = ({ joker }) => {
  const [isHovered, setIsHovered] = useState(false);
  // State para controlar a posição do tooltip ('top' ou 'bottom')
  const [tooltipPosition, setTooltipPosition] = useState('top');
  const slotRef = useRef(null);

  const handleMouseEnter = () => {
    if (slotRef.current) {
      // Pega as coordenadas do slot na tela
      const rect = slotRef.current.getBoundingClientRect();
      
      // Se a distância do topo da tela for menor que 120 pixels,
      // o tooltip não caberá em cima.
      if (rect.top < 120) {
        setTooltipPosition('bottom'); // Manda ele aparecer para baixo
      } else {
        setTooltipPosition('top'); // Senão, aparece para cima (padrão)
      }
    }
    setIsHovered(true);
  };

  if (!joker) {
    return <div ref={slotRef} className="joker-slot empty"></div>;
  }

  return (
    <div 
      ref={slotRef}
      className="joker-slot"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <JokerDisplay joker={joker} />
      {/* Passamos a posição calculada como uma prop para o tooltip */}
      {isHovered && <JokerTooltip joker={joker} position={tooltipPosition} />}
    </div>
  );
};

export default JokerSlot;