// src/reducers/gameReducer.js

import { initialState, GAME_STATES } from "./gameConstants";
import { loopReducer } from "./loopReducer";
import { roundReducer } from "./roundReducer";
import { JOKERS_DATABASE } from "../gameLogic/jokers";
import { TAROT_DATABASE } from "./tarots";

export function gameReducer(state = initialState, action) {
    // ***** INÍCIO DA CORREÇÃO *****
    // As declarações que foram removidas acidentalmente foram adicionadas de volta.
    const roundActions = ['DEAL', 'HIT', 'STAND', 'DEALER_PLAY', 'TOGGLE_CARD_SELECTION'];
    const loopActions = ['DETERMINE_WINNER', 'RESET_HAND', 'ADVANCE_TO_NEXT_BLIND'];
    // ***** FIM DA CORREÇÃO *****

    // A lógica agora verifica se a ação é de rodada E se não estamos no modo de mira.
    if (roundActions.includes(action.type) && !state.targetingMode) {
        return roundReducer(state, action);
    }
    
    if (loopActions.includes(action.type)) {
        return loopReducer(state, action);
    }

    switch (action.type) {
        case 'SET_JOKERS':
            return { ...state, activeJokers: action.payload };

        case 'GO_TO_SHOP':
            return { ...state, gameState: GAME_STATES.SHOP };
        
        case 'PURCHASE_ITEM': {
            const item = action.payload;
            if (state.money < item.price) {
                return state; 
            }
            if (item.type === 'joker') {
                if (state.activeJokers.some(joker => joker.id === item.id)) return state;
                const newJoker = JOKERS_DATABASE[item.id];
                if (newJoker) {
                    return {
                        ...state,
                        money: state.money - item.price,
                        activeJokers: [...state.activeJokers, newJoker],
                    };
                }
            } else if (item.type === 'tarot') {
                const newTarot = TAROT_DATABASE[item.id];
                if (newTarot) {
                    return {
                        ...state,
                        money: state.money - item.price,
                        consumables: [...state.consumables, newTarot],
                    };
                }
            }
            return state;
        }

        // Seção de Consumíveis
        case 'USE_CONSUMABLE': {
            if (state.gameState !== GAME_STATES.PLAYER_TURN || state.targetingMode) {
                return state;
            }
            const consumableId = action.payload;
            const tarotCard = state.consumables.find(c => c.id === consumableId);
            if (!tarotCard) return state;

            const updatedConsumables = state.consumables.filter(c => c.id !== consumableId);

            return {
                ...state,
                consumables: updatedConsumables,
                targetingMode: {
                    cardId: consumableId,
                    targetsNeeded: tarotCard.targetsNeeded,
                    selectedTargets: [],
                }
            };
        }

        case 'TARGET_CARD': {
            if (!state.targetingMode) return state;
            const targetCardId = action.payload;
            const { cardId, targetsNeeded, selectedTargets } = state.targetingMode;

            if (selectedTargets.includes(targetCardId)) return state;
            
            const newSelectedTargets = [...selectedTargets, targetCardId];
            
            if (newSelectedTargets.length < targetsNeeded) {
                return {
                    ...state,
                    targetingMode: { ...state.targetingMode, selectedTargets: newSelectedTargets },
                };
            }

            const tarotCard = TAROT_DATABASE[cardId];
            const newPlayerHand = tarotCard.applyEffect(state.playerHand, newSelectedTargets);

            return {
                ...state,
                playerHand: newPlayerHand,
                targetingMode: null,
            };
        }
        
        // Seção de Dev Mode
        case 'DEV_WIN_BLIND':
            return {
                ...state,
                totalScore: state.currentBlind.targetScore,
                gameState: GAME_STATES.BLIND_WON,
            };

        case 'DEV_ADD_MONEY':
            return {
                ...state,
                money: state.money + 100,
            };

        case 'DEV_ADD_JOKER': {
            const jokerId = action.payload;
            const jokerToAdd = JOKERS_DATABASE[jokerId];
            if (!jokerToAdd || state.activeJokers.some(j => j.id === jokerId)) {
                return state;
            }
            return {
                ...state,
                activeJokers: [...state.activeJokers, jokerToAdd],
            };
        }
        
        case 'DEV_ADD_TAROT': {
            const tarotId = action.payload;
            const tarotToAdd = TAROT_DATABASE[tarotId];
            if (!tarotToAdd) return state;
            return {
                ...state,
                consumables: [...state.consumables, tarotToAdd],
            };
        }

        case 'DEV_RESET_RUN':
            return initialState;

        default:
            return state;
    }
}