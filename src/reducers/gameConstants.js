// src/reducers/gameConstants.js

export const GAME_STATES = {
  BETTING: 'BETTING',
  PLAYER_TURN: 'PLAYER_TURN',
  DEALER_TURN: 'DEALER_TURN',
  SCORING: 'SCORING',
  ROUND_OVER: 'ROUND_OVER',
  BLIND_WON: 'BLIND_WON',
  SHOP: 'SHOP',
  GAME_OVER: 'GAME_OVER',
};

export const BLINDS = [
    { targetScore: 150, hands: 4, money: 10 },
    { targetScore: 800, hands: 4, money: 15 },
    { targetScore: 2000, hands: 3, money: 20 },
    { targetScore: 5000, hands: 3, money: 25 },
];

export const initialState = {
  gameState: GAME_STATES.BETTING,
  deck: [],
  playerHand: [],
  dealerHand: [],
  activeJokers: [],
  blinds: BLINDS,
  totalHandValue: 0,    // Renomeado de playerValue
  selectedValue: 0,       // Novo estado para o valor da seleção
  dealerValue: 0,
  roundWinner: null,
  money: 100,
  ante: 1,
  currentBlind: BLINDS[0],
  handsPlayed: 0,
  totalScore: 0,
  playerRoundScore: 0,
  dealerRoundScore: 0,
  previewChips: 0,
  previewMult: 0,
  selectedCardIds: [],
  cardsToSelect: 2,
};