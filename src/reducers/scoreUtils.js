// src/reducers/scoreUtils.js

export function getScoreBreakdown(hand, jokers) {
    if (!hand || hand.length === 0) return { chips: 0, mult: 1, xMult: 1 };
    
    let chips = hand.reduce((sum, card) => sum + card.base_value, 0);
    let mult = 1;
    let xMult = 1;
    let scoreCalculations = { chips, mult, xMult };

    for (const joker of jokers) {
        scoreCalculations = joker.applyEffect(scoreCalculations, hand);
    }
    return scoreCalculations;
}

export function calculateFinalScore(breakdown) {
    return breakdown.chips * breakdown.mult * breakdown.xMult;
}