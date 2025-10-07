// src/reducers/roundReducer.js

import { createDeck, shuffleDeck } from '../gameLogic/deck';
import { calculateHandValue } from '../gameLogic/blackjack';
import { GAME_STATES } from './gameConstants';
import { getScoreBreakdown } from './scoreUtils';

export function roundReducer(state, action) {
  switch (action.type) {
    case 'DEAL': {
      if (state.handsPlayed >= state.currentBlind.hands) return state;
      const playerDeck = shuffleDeck([...action.payload]);
      const playerHand = [playerDeck.pop(), playerDeck.pop(), playerDeck.pop()];
      const dealerSourceDeck = shuffleDeck(createDeck());
      const dealerHand = [dealerSourceDeck.pop(), dealerSourceDeck.pop()];
      
      return {
        ...state,
        deck: playerDeck, 
        playerHand, 
        dealerHand,
        totalHandValue: calculateHandValue(playerHand),
        selectedValue: 0,
        dealerValue: calculateHandValue(dealerHand),
        roundWinner: null,
        handsPlayed: state.handsPlayed + 1,
        gameState: GAME_STATES.PLAYER_TURN,
        playerRoundScore: 0, dealerRoundScore: 0,
        selectedCardIds: [],
        cardsToSelect: 2,
        previewChips: 0,
        previewMult: 0,
      };
    }
    
    case 'HIT': {
      if (state.gameState !== GAME_STATES.PLAYER_TURN || state.deck.length === 0) {
        return state;
      }
      
      const newDeck = [...state.deck];
      const newPlayerHand = [...state.playerHand, newDeck.pop()];
      const newTotalHandValue = calculateHandValue(newPlayerHand);
      
      return { 
        ...state, 
        deck: newDeck, 
        playerHand: newPlayerHand, 
        totalHandValue: newTotalHandValue, 
        cardsToSelect: state.cardsToSelect + 1, 
      };
    }

    case 'STAND': {
      if (state.gameState !== GAME_STATES.PLAYER_TURN) return state;
      if (state.selectedCardIds.length !== state.cardsToSelect) return state;

      // ***** NOVA LÓGICA DE BUST IMPLEMENTADA AQUI *****
      // Verificamos se a seleção do jogador estourou NO MOMENTO do STAND.
      if (state.selectedValue > 21) {
        // Se a seleção estoura, o turno acaba e vai direto para a pontuação.
        return { ...state, gameState: GAME_STATES.SCORING };
      }

      // Se a seleção for válida (não estourou), o jogo continua para o turno do dealer.
      return { ...state, gameState: GAME_STATES.DEALER_TURN, previewChips: 0, previewMult: 0 };
    }

    case 'DEALER_PLAY': {
      if (state.gameState !== GAME_STATES.DEALER_TURN) return state;
      let hand = [...state.dealerHand];
      let value = calculateHandValue(hand);
      let dealerSourceDeck = createDeck().filter(cardInDeck => 
        !hand.some(cardInHand => cardInDeck.rank === cardInHand.rank && cardInDeck.suit === cardInHand.suit)
      );
      dealerSourceDeck = shuffleDeck(dealerSourceDeck);

      while (value < 17) {
        hand.push(dealerSourceDeck.pop());
        value = calculateHandValue(hand);
      }
      return { ...state, dealerHand: hand, dealerValue: value, gameState: GAME_STATES.SCORING };
    }

    case 'TOGGLE_CARD_SELECTION': {
      if (state.gameState !== GAME_STATES.PLAYER_TURN) return state;
      const { payload: cardId } = action;
      const currentSelection = state.selectedCardIds;
      const isSelected = currentSelection.includes(cardId);
      const newSelection = isSelected 
        ? currentSelection.filter(id => id !== cardId)
        : [...currentSelection, cardId];

      const selectedCards = state.playerHand.filter(card => newSelection.includes(card.id));
      const { chips, mult } = getScoreBreakdown(selectedCards, state.activeJokers);
      const newSelectedValue = calculateHandValue(selectedCards);

      // ***** LÓGICA DE BUST REMOVIDA DAQUI *****
      // A seleção de cartas agora apenas atualiza os valores,
      // sem mudar o estado do jogo. Isso permite ao jogador testar combinações.
      return { 
        ...state, 
        selectedCardIds: newSelection,
        selectedValue: newSelectedValue,
        previewChips: chips,
        previewMult: mult,
      };
    }
    
    default:
      return state;
  }
}