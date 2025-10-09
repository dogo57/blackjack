// src/App.js

import React, { useReducer, useEffect, useState, useMemo } from 'react';
import { gameReducer } from './reducers/gameReducer';
import { initialState, GAME_STATES } from './reducers/gameConstants';
import { JOKERS_DATABASE } from './gameLogic/jokers';
import { createDeck } from './gameLogic/deck';
import Card from './components/Card';
import Shop from './components/Shop';
import DeckViewer from './components/DeckViewer';
import JokerSlot from './components/JokerSlot';
import Balatro from './components/Balatro';
import DevPanel from './components/DevPanel';
import ConsumableSlot from './components/ConsumableSlot';

// Garanta que os arquivos CSS necessários estão importados
import './App.css';
import './components/InfoPanel.css';
import './components/GameBoard.css';

const SHOP_ITEMS = [
  { id: 'joker_mult_plus_4', name: 'Coringa Básico', description: '+4 Mult', price: 10, type: 'joker' },
  { id: 'joker_chips_por_copas', name: 'Amante de Copas', description: '+20 Chips por Copas', price: 15, type: 'joker' },
  { id: 'blackjack_joker', name: 'Blackjack Joker', description: 'Bônus com 21', price: 25, type: 'joker' },
  { id: 'tarot_strength', name: 'Tarot - Strength', description: 'Aumenta o valor de 2 cartas.', price: 8, type: 'tarot' },
  { id: 'tarot_hanged_man', name: 'Tarot - Hanged Man', description: 'Destrói 2 cartas.', price: 5, type: 'tarot' },
];

const JOKER_SLOTS = 5;
const CONSUMABLE_SLOTS = 3;

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [isDeckViewerOpen, setDeckViewerOpen] = useState(false);
  const [isDevMode, setIsDevMode] = useState(false);

  const fullDeck = useMemo(() => createDeck(), []);

  const { 
    gameState, playerHand, dealerHand, totalHandValue, selectedValue, dealerValue,
    roundWinner, money, deck, activeJokers, ante, currentBlind,
    handsPlayed, totalScore, playerRoundScore, dealerRoundScore,
    previewChips, previewMult, selectedCardIds, cardsToSelect,
    consumables, targetingMode
  } = state;

  const canStand = selectedCardIds.length === cardsToSelect;
  const showRoundEndInfo = gameState === GAME_STATES.ROUND_OVER || gameState === GAME_STATES.SHOP || gameState === GAME_STATES.BLIND_WON;
  const showDealerHoleCard = showRoundEndInfo || gameState === GAME_STATES.DEALER_TURN || gameState === GAME_STATES.SCORING;

  useEffect(() => {
    if (gameState === GAME_STATES.DEALER_TURN) {
      setTimeout(() => dispatch({ type: 'DEALER_PLAY' }), 1000);
    }
    if (gameState === GAME_STATES.SCORING) {
      setTimeout(() => dispatch({ type: 'DETERMINE_WINNER' }), 500);
    }
    if (gameState === GAME_STATES.BLIND_WON) {
      const timer = setTimeout(() => {
        dispatch({ type: 'GO_TO_SHOP' });
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  const handleAdvanceFromShop = () => {
    dispatch({ type: 'ADVANCE_TO_NEXT_BLIND' });
  };

  const handlePurchaseItem = (itemId) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (item) {
      dispatch({ type: 'PURCHASE_ITEM', payload: item });
    }
  };

  const handleCardClick = (cardId) => {
    if (targetingMode) {
      dispatch({ type: 'TARGET_CARD', payload: cardId });
    } else {
      // Corrigido para passar o cardId diretamente
      dispatch({ type: 'TOGGLE_CARD_SELECTION', payload: cardId });
    }
  };

  const renderRoundResult = () => {
    if (!showRoundEndInfo || !roundWinner) return null;
    if (roundWinner === 'DEALER' && selectedValue > 21) return "VOCÊ ESTOUROU!";
    if (dealerValue > 21) return "DEALER ESTOUROU!";
    if (roundWinner === 'PLAYER') return 'VOCÊ VENCEU O DUELO!';
    if (roundWinner === 'DEALER') return 'DEALER VENCEU O DUELO!';
    return null;
  };

  return (
    <div className="game-container">
      <div className="info-panel">
        <div className="info-box blind-box">
          <p>ANTE {ante}</p>
          <div className="score-target">Pontue {currentBlind.targetScore}</div>
        </div>

        {(gameState !== GAME_STATES.PLAYER_TURN) && (
            <div className="info-box round-score-box">
                <p>PONTUAÇÃO TOTAL</p>
                <span>{totalScore}</span>
            </div>
        )}
        
        {gameState === GAME_STATES.PLAYER_TURN && (
          <div className="info-box score-preview-box">
            <p>PONTUAÇÃO DA SELEÇÃO</p>
            <div className="calc-display">
              <span className="chips">{Math.round(previewChips)}</span>
              <small>x</small>
              <span className="multiplier">{previewMult.toFixed(1)}</span>
            </div>
            <div className="preview-total">
              = {Math.round(previewChips * previewMult)}
            </div>
          </div>
        )}
        
        <div className="actions-area">
          {gameState === GAME_STATES.BETTING && ( 
            <button onClick={() => dispatch({ type: 'DEAL', payload: fullDeck })}>JOGAR MÃO</button> 
          )}
          {gameState === GAME_STATES.PLAYER_TURN && (
            <>
              <p className="selection-prompt">
                Selecione {cardsToSelect} cartas para jogar
              </p>
              <button onClick={() => dispatch({ type: 'HIT' })} disabled={!!targetingMode}>HIT ({selectedValue})</button>
              <button onClick={() => dispatch({ type: 'STAND' })} disabled={!canStand || !!targetingMode}>
                STAND
              </button>
            </>
          )}
          {gameState === GAME_STATES.ROUND_OVER && ( <button onClick={() => dispatch({ type: 'RESET_HAND' })}>PRÓXIMA MÃO</button> )}
          {gameState === GAME_STATES.BLIND_WON && ( <p className='info-text'>Você venceu o Blind!</p> )}
          {gameState === GAME_STATES.GAME_OVER && ( <p className='game-over-text'>Fim de Jogo.</p> )}
        </div>

        <div className="info-box stats-box">
          <div><p>Mãos: {handsPlayed} / {currentBlind.hands}</p></div>
        </div>
        <div className="info-box money-box">${money}</div>
        
        {isDevMode && <DevPanel dispatch={dispatch} />}
        <button onClick={() => setIsDevMode(prev => !prev)} className="dev-toggle-button">
          {isDevMode ? 'Ocultar Dev Mode' : 'Mostrar Dev Mode'}
        </button>
      </div>

      <div className="game-board">
        <Balatro isRotate={false} mouseInteraction={true} pixelFilter={700} />
        
        <div className="jokers-area">
          {Array.from({ length: JOKER_SLOTS }).map((_, index) => {
            const joker = activeJokers[index];
            return <JokerSlot key={joker?.id || index} joker={joker} />;
          })}
        </div>
        
        <div className="consumables-area">
          {Array.from({ length: CONSUMABLE_SLOTS }).map((_, index) => {
            const consumable = consumables[index];
            return (
              <ConsumableSlot
                key={consumable?.id || index}
                consumable={consumable}
                isDisabled={!!targetingMode || gameState !== GAME_STATES.PLAYER_TURN}
                onUse={(id) => dispatch({ type: 'USE_CONSUMABLE', payload: id })}
              />
            );
          })}
        </div>

        <div className="hand-area dealer-hand">
          {showRoundEndInfo && dealerRoundScore > 0 && (<div className="score-battle-display dealer">{dealerRoundScore}</div>)}
          <span className="hand-value-display">Dealer: {showDealerHoleCard ? dealerValue : '?'}</span>
          <div className='cards-container'>
            {dealerHand.map((card, index) => (
              <Card key={card.id} card={card} isHidden={!showDealerHoleCard && index === 1} />
            ))}
          </div>
        </div>
        
        <div className="round-result-display">{renderRoundResult()}</div>

        <div className="hand-area player-hand">
          {showRoundEndInfo && playerRoundScore > 0 && (<div className="score-battle-display player">{playerRoundScore}</div>)}
          
          {targetingMode ? (
            <span className="hand-value-display targeting-prompt">
              Selecione {targetingMode.targetsNeeded - targetingMode.selectedTargets.length} carta(s)
            </span>
          ) : (
            <span className="hand-value-display">
              Seleção: {selectedValue} (Mão Total: {totalHandValue})
            </span>
          )}

          <div className='cards-container'>
            {playerHand.map((card, index) => {
              const numCards = playerHand.length;
              const cardIndexFromCenter = index - (numCards - 1) / 2;
              const rotation = cardIndexFromCenter * 5; 
              const translateY = Math.abs(cardIndexFromCenter) * 8; 

              const wrapperStyle = { transform: `rotate(${rotation}deg) translateY(${translateY}px)` };

              const isSelected = selectedCardIds.includes(card.id);
              const isTargeted = targetingMode?.selectedTargets.includes(card.id);
              const wrapperClassName = `card-wrapper ${isSelected ? 'selected' : ''}`;

              return (
                <div key={card.id} className={wrapperClassName} style={wrapperStyle}>
                  <Card 
                    card={card}
                    isSelected={isSelected}
                    isTargeted={isTargeted}
                    onClick={() => handleCardClick(card.id)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="deck-area" onClick={() => setDeckViewerOpen(true)}>
          <div className="deck-count">{deck.length}/52</div>
        </div>
      </div>

      <Shop 
        isOpen={gameState === GAME_STATES.SHOP}
        money={money}
        itemsForSale={SHOP_ITEMS.filter(item => item.type === 'tarot' || !activeJokers.some(joker => joker.id === item.id))}
        onPurchaseItem={handlePurchaseItem}
        onAdvance={handleAdvanceFromShop}
      />

      {isDeckViewerOpen && (
        <DeckViewer
          fullDeck={fullDeck}
          playDeck={deck}
          onClose={() => setDeckViewerOpen(false)}
        />
      )}
    </div>
  );
}

export default App;