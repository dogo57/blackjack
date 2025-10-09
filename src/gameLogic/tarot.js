// src/gameLogic/tarots.js

// As importações foram atualizadas para buscar as imagens específicas de cada carta de Tarô
// da pasta que você criou.
import StrengthTarotImage from '../assets/images/tarots/tarot_strength.png';
import HangedManTarotImage from '../assets/images/tarots/tarot_hanged_man.png';

export const TAROT_DATABASE = {
  tarot_strength: {
    id: "tarot_strength",
    name: "Strength",
    description: "Aumenta o valor base de 2 cartas selecionadas em +1.",
    // A propriedade 'image' agora usa a imagem correta importada acima.
    image: StrengthTarotImage,
    targetsNeeded: 2,
    /**
     * Aplica o efeito nas cartas da mão do jogador.
     * @param {Array} playerHand - A mão atual do jogador.
     * @param {Array} targetIds - Os IDs das cartas selecionadas como alvo.
     * @returns {Array} A nova mão do jogador com as cartas modificadas.
     */
    applyEffect: (playerHand, targetIds) => {
      return playerHand.map(card => {
        if (targetIds.includes(card.id)) {
          console.log(`Applying Strength to ${card.displayRank}${card.suit}. New value: ${card.base_value + 1}`);
          return { ...card, base_value: card.base_value + 1 };
        }
        return card;
      });
    },
  },
  tarot_hanged_man: {
    id: "tarot_hanged_man",
    name: "The Hanged Man",
    description: "Destrói até 2 cartas selecionadas da sua mão.",
    // A propriedade 'image' também foi atualizada para esta carta.
    image: HangedManTarotImage,
    targetsNeeded: 2,
     /**
     * Remove as cartas alvo da mão do jogador.
     * @param {Array} playerHand - A mão atual do jogador.
     * @param {Array} targetIds - Os IDs das cartas selecionadas como alvo.
     * @returns {Array} A nova mão do jogador sem as cartas destruídas.
     */
    applyEffect: (playerHand, targetIds) => {
      console.log(`Destroying ${targetIds.length} card(s).`);
      return playerHand.filter(card => !targetIds.includes(card.id));
    },
  },
};