// src/components/DeckViewer.js

import React from 'react';
import Card from './Card'; // Reutilizamos nosso componente de carta
import './DeckViewer.css';

const DeckViewer = ({ fullDeck, playDeck, onClose }) => {
  // Para uma verificação de performance muito rápida, criamos um Set com os IDs das cartas restantes no baralho.
  const remainingCardIds = new Set(playDeck.map(card => card.id));

  return (
    // O overlay escuro que fecha ao ser clicado
    <div className="deck-viewer-overlay" onClick={onClose}>
      {/* O container principal do conteúdo, que impede o fechamento ao ser clicado */}
      <div className="deck-viewer-content" onClick={(e) => e.stopPropagation()}>
        <h2>Cartas Restantes no Baralho</h2>
        <div className="deck-grid">
          {fullDeck.map(card => {
            // Uma carta é considerada "usada" se seu ID não está no conjunto de cartas restantes.
            const isUsed = !remainingCardIds.has(card.id);
            return (
              <Card 
                key={card.id} 
                card={card}
                isUsed={isUsed} // Nova prop para indicar se a carta foi usada
                isViewerCard={true} // Nova prop para desabilitar animações de hover
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DeckViewer;