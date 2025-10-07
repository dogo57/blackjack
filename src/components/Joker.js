// src/components/Joker.js

import React from 'react';

// Componente para o Tooltip (a caixa de informações)
export const JokerTooltip = ({ joker, position }) => {
  // Adiciona a classe 'flipped' se a posição for 'bottom'
  const tooltipClass = `joker-tooltip ${position === 'bottom' ? 'flipped' : ''}`;

  // Função para analisar a descrição e colorir palavras-chave
  const parseDescription = (text) => {
    // Divide a string por espaços, mas mantém os espaços para a reconstrução
    const parts = text.split(/(\s+)/); 
    return parts.map((part, index) => {
      // Usamos toLowerCase para garantir que pegamos "Mult", "mult", "Chips", "chips", etc.
      const lowerPart = part.toLowerCase();
      if (lowerPart.includes('mult')) {
        return <span key={index} className="mult-text">{part}</span>;
      }
      if (lowerPart.includes('chips')) {
        return <span key={index} className="chips-text">{part}</span>;
      }
      // Retorna a palavra ou o espaço em branco original se não for uma palavra-chave
      return part;
    });
  };

  return (
    <div className={tooltipClass}>
      <div className="tooltip-header">
        {joker.name}
      </div>
      <div className="tooltip-body">
        {parseDescription(joker.description)}
      </div>
    </div>
  );
};


// Componente para o Display (o Coringa visível no slot)
export const JokerDisplay = ({ joker }) => {
    return (
        // O container agora renderiza uma imagem
        <div className="joker-display">
          <img src={joker.image} alt={joker.name} />
        </div>
    );
};