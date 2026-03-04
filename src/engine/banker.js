
// no need to import MONEY_VALUES, gameState, etc.
// calculateOffer receives gameState - 
// all it needs: remainingValues, roundNumber

/* computing multiplier
common modeling approach:
early rounds → banker offers low % of EV
later rounds → banker offers higher %
we can use a linear growth multiplier based on round:
const multipliers = {
  1: 0.5,
  2: 0.6,
  3: 0.7,
  4: 0.8,
  5: 0.9
};
simpler:
const multiplier = Math.min(0.4 + (gameState.roundNumber * 0.1));
rounding offers:
Math.round((ev * multiplier) / 1000) * 1000; // 36,704 --> 37,000 */

// pure function 
// gameState = cases array
export const calculateOffer = (gameState) => {

    // not modifying state - no need to create a copy of gameState
    const { remainingValues, roundNumber } = gameState;

    if (remainingValues.length === 0) return 0;

    // expected value
    const sum = remainingValues.reduce((acc, val) => acc + val, 0);
    const ev = sum / remainingValues.length;

    // multiplier curve
    // Math.min(x,y): caps multiplier at 0.95
    const multiplier = Math.min(0.4 + gameState.roundNumber * 0.1, 0.95);

    const rawOffer = ev * multiplier;

    // round to nearest 1000
    const roundedOffer = Math.round(rawOffer / 1000) * 1000;
    return roundedOffer;
}

// increments round 
export const advanceRound = (gameState) => {
    const newState = { ...gameState };
    newState.roundNumber += 1;
    return newState;
}

// export { calculateOffer, advanceRound };