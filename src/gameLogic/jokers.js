// src/gameLogic/jokers.js

// 1. IMPORTAMOS AS ARTES DOS CORINGAS
import JokerMultPlus4 from '../assets/images/jokers/joker_mult_plus_4.png';
import JokerChipsPorCopas from '../assets/images/jokers/joker_chips_por_copas.png';
import BlackjackJoker from '../assets/images/jokers/blackjack_joker.png';


export const JOKERS_DATABASE = {

  // --- SEUS JOKERS ORIGINAIS (ADAPTADOS PARA O NOVO SISTEMA) ---

  joker_mult_plus_4: {
    id: "joker_mult_plus_4",
    name: "Coringa Básico",
    description: "+4 Mult",
    image: JokerMultPlus4, // <-- ARTE ADICIONADA
    /**
     * ADAPTADO: Agora a função recebe 'scoreCalcs' em vez de 'gameState'.
     * Ela adiciona +4 ao 'mult' aditivo.
     */
    applyEffect: (scoreCalcs, handPlayed) => {
      console.log("Aplicando efeito: +4 Mult");
      return {
        ...scoreCalcs,
        mult: scoreCalcs.mult + 4,
      };
    },
  },

  joker_chips_por_copas: {
    id: "joker_chips_por_copas",
    name: "Amante de Copas",
    description: "+20 Chips se a mão jogada tiver uma carta de Copas",
    image: JokerChipsPorCopas, // <-- ARTE ADICIONADA
    /**
     * ADAPTADO: Agora a função recebe 'scoreCalcs' em vez de 'gameState'.
     * Ela adiciona +20 aos 'chips' base se a condição for atendida.
     */
    applyEffect: (scoreCalcs, handPlayed) => {
      const hasHearts = handPlayed.some(card => card.suit === "♥");

      if (hasHearts) {
        console.log("Aplicando efeito: +20 Chips por ter Copas");
        return {
          ...scoreCalcs,
          chips: scoreCalcs.chips + 20,
        };
      }
      
      // Se não houver copas, retorna os cálculos sem modificação.
      return scoreCalcs;
    },
  },

  // --- NOVO JOKER DA FASE 3 ---

  blackjack_joker: {
    id: 'blackjack_joker',
    name: "Blackjack Joker",
    description: "+0.1 Mult por chip base. x10 Mult com 21. x0 com Bust.",
    image: BlackjackJoker, // <-- ARTE ADICIONADA
    /**
     * Aplica o efeito do Joker no objeto de cálculo de pontuação.
     * @param {object} scoreCalcs - O objeto contendo { chips, mult, xMult }.
     * @param {Array} handPlayed - As cartas que foram jogadas.
     * @returns {object} O objeto scoreCalcs modificado.
     */
    applyEffect: (scoreCalcs, handPlayed) => {
      // Usa o valor base das cartas para o cálculo, como na regra.
      const baseChipsSum = handPlayed.reduce((sum, card) => sum + card.base_value, 0);

      // Regra do BUST: Não contribui em nada.
      if (baseChipsSum > 21) {
        return scoreCalcs;
      }
      
      // Regra do BLACKJACK: Aplica um multiplicador Exponencial (X-Mult).
      if (baseChipsSum === 21) {
        scoreCalcs.xMult *= 10;
        return scoreCalcs;
      }

      // Regra Padrão: Adiciona ao multiplicador Aditivo (Mult).
      const multBonus = baseChipsSum * 0.1;
      scoreCalcs.mult += multBonus;
      
      return scoreCalcs;
    }
  }

  // Adicione mais Jokers aqui no futuro...
};