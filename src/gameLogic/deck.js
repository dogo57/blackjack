// src/gameLogic/deck.js
import { v4 as uuidv4 } from 'uuid'; // Para IDs únicos, instale com: npm install uuid

const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = [
  { rank: 2, value: 2 }, { rank: 3, value: 3 }, { rank: 4, value: 4 },
  { rank: 5, value: 5 }, { rank: 6, value: 6 }, { rank: 7, value: 7 },
  { rank: 8, value: 8 }, { rank: 9, value: 9 }, { rank: 10, value: 10 },
  { rank: 11, value: 10, display: "J" }, // J
  { rank: 12, value: 10, display: "Q" }, // Q
  { rank: 13, value: 10, display: "K" }, // K
  { rank: 14, value: 11, display: "A" }, // A
];

export function createDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const rankInfo of RANKS) {
      deck.push({
        id: uuidv4(),
        rank: rankInfo.rank,
        displayRank: rankInfo.display || String(rankInfo.rank),
        suit: suit,
        base_value: rankInfo.value,
        enhancements: {
          gold: false,
          chip_bonus: 0,
          mult_bonus: 0,
        },
      });
    }
  }
  return deck;
}

// Função para embaralhar o deck (algoritmo Fisher-Yates)
export function shuffleDeck(deck) {
  let currentIndex = deck.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [deck[currentIndex], deck[randomIndex]] = [
      deck[randomIndex], deck[currentIndex]];
  }

  return deck;
}