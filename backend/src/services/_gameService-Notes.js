

/* move game logic here!

COPY:
frontend/src/engine/
frontend/src/state/

👉 Move:
    •	game rules
    •	banker logic
    •	round progression
    •	reducer logic (VERY important) */

// organize it like this:
// 1. imports (copied from your engine files)
import { MONEY_VALUES } from "./constants.js";
import shuffle from "./shuffle.js";
import { calculateOffer, advanceRound } from './banker.js';
import { initializeGame, openCase, selectPlayerCase } from './gameEngine.js';
import { openCase, selectPlayerCase, handleDealDecision } from "../engine/gameEngine";
import { calculateOffer, advanceRound } from "../engine/banker";

// 2. game initialization
export function createGame() { }
// these are functions that operate directly on game state,
// and are completely independent of React work

// previous: “Click button → change state”
// refactor: “Action → State Transition → Derived Flags → UI Reacts”

// nice functions
// gameState.remainingValues.some(val => val >= 500000);
// const hasBigValue = cases.some(c => c.value > 1000);
// check if player selected any case. works if playerCase is only
// ever assigned from existing cases.
// gameState.playerCase !== null;
// or, check if selected case is in cases array
// gameState.cases.some(c => c.caseNumber === gameState.playerCase);

// state creation (distinct from React state)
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
        casesPerRound: [6, 5, 4, 3, 2, 1],
        openedThisRound: 0, // start of round 
        roundNumber: 1,
        bankerOffer: null,
        phase: "selectCase",
        gameOver: false,
        actionLog: []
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


// 3. core game logic
export function openCase(game, caseId) { }
export function calculateOffer(game) { }
export function advanceRound(game) { }

// state transition (modifies engine state)

export const openCase = (gameState, caseNumber) => {

    // find and assign the case called (caseNumber)
    const caseObj = gameState.cases.find(c => c.caseNumber === caseNumber);

    // handles: non-existent case (99), case already opened, opening player's own case 
    if (!caseObj || caseObj.opened || caseObj.caseNumber === gameState.playerCase || gameState.gameOver) {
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

    let bankerOffer = null;

    let nextPhase = "opening";

    if (bankerReady) {
        nextPhase = "banker";
    }

    return {
        ...gameState,
        cases: updatedCases,
        remainingValues: updatedRemainingValues,
        openedCases: updatedOpenedCases,
        openedThisRound,
        bankerOffer,
        phase: nextPhase
    }
}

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
    const multiplier = Math.min(0.4 + roundNumber * 0.1, 0.95);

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

// export const advanceRound = (gameState) => {
//     return {
//         ...gameState,
//         roundNumber: gameState.roundNumber + 1,
//         openedThisRound: 0,
//     }
// }

// 4. decision handling
export function makeDecision(game, decision) { }

export const handleDealDecision = (gameState, decision) => {

    if (gameState.phase !== "banker") return gameState;  // guard clause

    if (decision === 'deal') {
        return {
            ...gameState,
            phase: "gameOver",
            gameOver: true,
            finalWinnings: gameState.bankerOffer,
            bankerOffer: null, // clears offer at game end - avoids UI issues
        }
    }

    if (decision === 'noDeal') {
        const nextState = advanceRound(gameState);

        return {
            ...nextState,
            bankerOffer: null,
            phase: "opening",
        };
    }
    return gameState;
}

// 5. helpers (shuffle, constants, etc.)

// constants
export const MONEY_VALUES = [
    0.01,
    1,
    5,
    10,
    25,
    50,
    75,
    100,
    200,
    300,
    400,
    500,
    750,
    1000,
    5000,
    10000,
    25000,
    50000,
    75000,
    100000,
    200000,
    300000,
    400000,
    500000,
    750000,
    1000000
];
const sum = MONEY_VALUES.reduce((acc, val) => acc + val, 0);
console.log('sum:', sum); // 3,418,416.01
const ev = sum / MONEY_VALUES.length;
console.log('ev:', ev);
// all 26 cases remaining --> offer: 131,447
// opened: 0.01, 1, 5 --> offer: 148,626
// opened: 750k, 500k, 1m --> offer: 50,800

/* shuffle.js
this uses Fisher-Yates shuffle. it automatically handles shrinking range.
    On first iteration: i = 25 → j in [0..25]
    Next iteration: i = 24 → j in [0..24]
    etc. */

/* shuffle will almost always result in a different arrangement, since j is random.
   the number of permutations increases with arr.length. it grows factorially.
   Ex: if arr = [1,5,10,50] --> 4! = 24 possible permutations. 
       if arr is 26 values --> 26! =  4.03 × 10²⁶ possible shuffles.
*/
export const shuffle = (array) => {
    // avoid mutation
    const arr = [...array];
    for (let i = arr.length - 1; i >= 1; i--) {
        /*	this assigns j to an integer in a range [0,i], where i starts at 26.
            Math.random(): decimal between 0+1 → 0 ≤ r < 1
            r * (i + 1) → 0 ≤ r*(i+1) < i+1
            Math.floor(...) → integer between 0 and i, inclusive */
        let j = Math.floor(Math.random() * (i + 1));
        // swap arr[i] and arr[j] in place - achieves uniformity.
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ?
export const getPlayerCaseValue = (gameState) => {
    const playerCase = gameState.cases.find(
        c => c.caseNumber === gameState.playerCase
    );
    // example:
    // You won $80,000
    // Your case contained $750,000
    return playerCase?.value;
};

// to do?
// export const endGame = () => {

// }

// export const resetGame = () => {

// }

// export const swapCase = () => {

// }

// ?
// gameReducer.js
export const gameReducer = (state, action) => {
    // console.log("Reducer action:", action);
    switch (action.type) {

        case "OPEN_CASE":
            const newState = openCase(state, action.caseNumber);

            // check if round has finished
            if (newState.phase === "banker") {

                console.log("BANKER STATE:", {
                    remainingValues: newState.remainingValues,
                    roundNumber: newState.roundNumber
                });
                const offer = calculateOffer(newState);

                return {
                    ...newState,
                    bankerOffer: offer,
                    actionLog: [
                        ...state.actionLog,
                        { type: "OPEN_CASE", caseNumber: action.caseNumber },
                        { type: "BANKER_OFFER", offer }
                    ]
                };
            }
            return {
                ...newState,
                actionLog: [
                    ...state.actionLog,
                    { type: "OPEN_CASE", caseNumber: action.caseNumber }
                ]
            };

        case "DEAL":
            return {
                ...handleDealDecision(state, "deal"),
                actionLog: [
                    ...state.actionLog,
                    { type: "DEAL" }
                ]
            };
        case "NO_DEAL":
            return {
                ...handleDealDecision(state, "noDeal"),
                actionLog: [
                    ...state.actionLog,
                    { type: "NO_DEAL" }
                ]
            };

        // reducer case - when set-offer happens, run this code, return new state 
        case "SET_OFFER":
            return {
                ...state,
                bankerOffer: action.offer
            };

        case "ADVANCE_ROUND":
            return advanceRound(state);

        case "SELECT_CASE":
            return {
                ...selectPlayerCase(state, action.caseNumber),
                actionLog: [
                    ...state.actionLog,
                    { type: "SELECT_CASE", caseNumber: action.caseNumber }
                ]
            };

        default:
            return state;
    }
}