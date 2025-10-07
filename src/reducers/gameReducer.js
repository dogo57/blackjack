// src/reducers/gameReducer.js

import { initialState, GAME_STATES } from "./gameConstants";
import { loopReducer } from "./loopReducer";
import { roundReducer } from "./roundReducer";
import { JOKERS_DATABASE } from "../gameLogic/jokers";

export function gameReducer(state = initialState, action) {
    const roundActions = ['DEAL', 'HIT', 'STAND', 'DEALER_PLAY', 'TOGGLE_CARD_SELECTION'];
    const loopActions = ['DETERMINE_WINNER', 'RESET_HAND', 'ADVANCE_TO_NEXT_BLIND'];

    if (roundActions.includes(action.type)) {
        return roundReducer(state, action);
    }
    
    if (loopActions.includes(action.type)) {
        return loopReducer(state, action);
    }

    switch (action.type) {
        case 'SET_JOKERS':
            return { ...state, activeJokers: action.payload };

        // ***** ADICIONE ESTE NOVO CASE *****
        // Esta ação simplesmente muda o estado para SHOP.
        case 'GO_TO_SHOP':
            return { ...state, gameState: GAME_STATES.SHOP };
        
        // A lógica de compra agora deve estar no roundReducer para manter a organização
        case 'PURCHASE_ITEM': {
            const item = action.payload;
            if (state.money < item.price || state.activeJokers.some(joker => joker.id === item.id)) {
                return state; 
            }
            if (item.type === 'joker') {
                const newJoker = JOKERS_DATABASE[item.id];
                if (newJoker) {
                    return {
                        ...state,
                        money: state.money - item.price,
                        activeJokers: [...state.activeJokers, newJoker],
                    };
                }
            }
            return state;
        }

        default:
            return state;
    }
}