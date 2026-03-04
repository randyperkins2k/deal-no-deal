
import { MONEY_VALUES } from "./constants.js";
import shuffle from "./shuffle.js";

// these are functions that operate directly on game state,
// and are completely independent of React work

// previous: “Click button → change state”
// refactor: “Action → State Transition → Derived Flags → UI Reacts”

// nice functions
gameState.remainingValues.some(val => val >= 500000);
const hasBigValue = cases.some(c => c.value > 1000);
// check if player selected any case. works if playerCase is only
// ever assigned from existing cases.
gameState.playerCase !== null;
// or, check if selected case is in cases array
gameState.cases.some(c => c.caseNumber === gameState.playerCase);

// 1 - state creation (distinct from React state)
export const initializeGame = () => {
    const shuffledValues = shuffle([...MONEY_VALUES]);

    const cases = [];

    for (let i = 1; i <= 26; i++) {
        cases.push({
            caseNumber: i,
            value: shuffledValues[i - 1],
            opened: false
        });
    }
    return {
        // state properties, not standalone variables (no importing needed) 
        // ex: const gameState = initializeGame;
        // then: gameState.remainingValues, gameState.playerCase, etc.
        cases,
        remainingValues: [...MONEY_VALUES],
        playerCase: null,
        openedCases: [],
        bankerReady: false,
        casesPerRound: [6, 5, 4, 3, 2, 1],
        roundNumber: 1,
        currentOffer: 0,
        gameOver: false
    }
}

// 2 - state transition (modifies engine state)

// gameState = { cases, ... }
export const openCase = (gameState, caseNumber) => {

    // find and assign the case called (caseNumber)
    const caseObj = gameState.cases.find(c => c.caseNumber === caseNumber);

    // handles: non-existent case (99), case already opened, opening player's own case 
    if (!caseObj || caseObj.opened || caseObj.caseNumber === newState.playerCase || gameState.gameOver) {
        return gameState;
    }

    // immutable
    const updatedCases = gameState.cases.map(c =>
        c.caseNumber === caseNumber
            ? { ...c, opened: true }
            : c
    );

    // recall: remainingValues = [5, 10, ..., 1m];
    // remove the MONEY_VALUE from the case (100, 5000, etc.), not the caseNumber
    const valueRemoved = caseObj.value;

    const updatedRemainingValues = gameState.remainingValues.filter(
        val => val !== valueRemoved
    )

    const updatedOpenedCases = [...gameState.openedCases, caseNumber];

    const openedThisRound = gameState.openedThisRound + 1;

    const requiredThisRound = gameState.casesPerRound[gameState.roundNumber - 1] ?? 0;

    const bankerReady = openedThisRound >= requiredThisRound;

    return {
        ...gameState,
        cases: updatedCases,
        remainingValues: updatedRemainingValues,
        openedCases: updatedOpenedCases,
        openedThisRound,
        bankerReady
    }
}

// after initialize, player selects own case 
export const selectPlayerCase = (gameState, caseNumber) => {
    const newState = { ...gameState }; // copy

    const caseObj = newState.cases.find(
        c => c.caseNumber === caseNumber
    ); // assign caseNumber to work with

    if (newState.playerCase !== null || !caseObj) {
        return newState;
    } // handles invalid cases 

    newState.playerCase = caseNumber; // set case 

    return newState;
}

export const advanceRound = (gameState) => {
    if (!gameState.bankerReady || gameState.gameOver) {
        return gameState;
    }
    return {
        ...gameState,
        roundNumber: gameState.roundNumber + 1,
        openedThisRound: 0,
        bankerReady: false
    }
}
// const endGame = () => {

// }

// const resetGame = () => {

// }

// const swapCase = () => {

// }

// export { initializeGame, openCase, selectPlayerCase };
