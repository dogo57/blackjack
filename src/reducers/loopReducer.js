// src/reducers/loopReducer.js

import { initialState, GAME_STATES } from "./gameConstants";
import { getScoreBreakdown, calculateFinalScore } from './scoreUtils';

export function loopReducer(state, action) {
    switch (action.type) {
        case 'DETERMINE_WINNER': {
            if (state.gameState !== GAME_STATES.SCORING) {
                return state;
            }
            let winner = null, scoreToAdd = 0, playerScore = 0, dealerScore = 0;
            const playedHand = state.playerHand.filter(card => state.selectedCardIds.includes(card.id));

            // A verificação de BUST (estourar) agora usa o valor da SELEÇÃO.
            if (state.selectedValue > 21) {
                winner = 'DEALER';
            } else if (state.dealerValue > 21) {
                winner = 'PLAYER';
                playerScore = calculateFinalScore(getScoreBreakdown(playedHand, state.activeJokers));
                scoreToAdd = playerScore;
            } else {
                playerScore = calculateFinalScore(getScoreBreakdown(playedHand, state.activeJokers));
                dealerScore = calculateFinalScore(getScoreBreakdown(state.dealerHand, state.activeJokers));
                if (playerScore >= dealerScore) {
                    winner = 'PLAYER';
                    scoreToAdd = playerScore;
                } else {
                    winner = 'DEALER';
                }
            }
            const newTotalScore = state.totalScore + scoreToAdd;
            const nextGameState = newTotalScore >= state.currentBlind.targetScore ? GAME_STATES.BLIND_WON : GAME_STATES.ROUND_OVER;

            return {
                ...state,
                roundWinner: winner,
                totalScore: Math.round(newTotalScore),
                playerRoundScore: Math.round(playerScore),
                dealerRoundScore: Math.round(dealerScore),
                gameState: nextGameState,
            };
        }
        
        case 'RESET_HAND': {
            if (state.handsPlayed >= state.currentBlind.hands) {
                return { ...state, gameState: GAME_STATES.GAME_OVER };
            }
            return {
                ...state,
                playerHand: [], 
                dealerHand: [], 
                totalHandValue: 0, 
                selectedValue: 0,
                dealerValue: 0,
                roundWinner: null, 
                gameState: GAME_STATES.BETTING,
                playerRoundScore: 0, 
                dealerRoundScore: 0,
                previewChips: 0, 
                previewMult: 0, 
                selectedCardIds: [],
                cardsToSelect: 2,
            };
        }
        
        case 'ADVANCE_TO_NEXT_BLIND': {
            const nextAnte = state.ante + 1;
            const nextBlind = state.blinds[nextAnte - 1];
            if (!nextBlind) {
                return { ...state, gameState: GAME_STATES.GAME_OVER }; 
            }
            return {
                ...initialState,
                money: state.money, 
                activeJokers: state.activeJokers,
                ante: nextAnte, 
                currentBlind: nextBlind,
                gameState: GAME_STATES.BETTING,
            };
        }
        
        default:
            return state;
    }
}