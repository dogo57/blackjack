// src/gameLogic/blackjack.js

/**
 * Calcula o valor total de uma mão de cartas de Blackjack.
 * Trata o Ás como 11 ou 1, conforme necessário.
 * @param {Array} hand - Um array de objetos de carta.
 * @returns {number} O valor efetivo da mão.
 */
export function calculateHandValue(hand) {
  if (!hand || hand.length === 0) {
    return 0;
  }

  let total = 0;
  let aceCount = 0;

  // Soma os valores, tratando Ases inicialmente como 11
  for (const card of hand) {
    if (card.rank >= 11 && card.rank <= 13) { // J, Q, K
      total += 10;
    } else if (card.rank === 14) { // Ás
      aceCount += 1;
      total += 11;
    } else {
      total += card.rank;
    }
  }

  // Ajusta o valor dos Ases se a soma estourar 21
  // Este loop roda para cada Ás que precisa ser convertido de 11 para 1
  while (total > 21 && aceCount > 0) {
    total -= 10; // Converte um Ás de 11 para 1
    aceCount -= 1;
  }

  return total;
}