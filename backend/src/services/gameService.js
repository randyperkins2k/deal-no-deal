
// 1. imports 

import { MONEY_VALUES } from "./constants.js";
import shuffle from "./shuffle.js";

// 1. game init 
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
        cases,
        remainingValues: [...MONEY_VALUES],
        playerCase: null,
        openedCases: [],
        casesPerRound: [6, 5, 4, 3, 2, 1],
        openedThisRound: 0,
        roundNumber: 1,
        bankerOffer: null,
        phase: "selectCase",
        gameOver: false,
        actionLog: []
    }
}

// 3. core logic

export const openCase = (gameState, caseNumber) => {
    const caseObj = gameState.cases.find(c => c.caseNumber === caseNumber);
    if (!caseObj || caseObj.opened || caseObj.caseNumber === gameState.playerCase || gameState.gameOver) {
        return gameState;
    }
    const updatedCases = gameState.cases.map(c =>
        c.caseNumber === caseNumber
            ? { ...c, opened: true }
            : c
    );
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

export const selectPlayerCase = (gameState, caseNumber) => {
    const newState = { ...gameState };
    const caseObj = newState.cases.find(
        c => c.caseNumber === caseNumber
    );
    if (newState.playerCase !== null || !caseObj) {
        return newState;
    }
    newState.playerCase = caseNumber;
    return newState;
}

// 3. banker logic

export const calculateOffer = (gameState) => {
    const { remainingValues, roundNumber } = gameState;
    if (remainingValues.length === 0) return 0;
    const sum = remainingValues.reduce((acc, val) => acc + val, 0);
    const ev = sum / remainingValues.length;
    const multiplier = Math.min(0.4 + roundNumber * 0.1, 0.95);
    const rawOffer = ev * multiplier;
    const roundedOffer = Math.round(rawOffer / 1000) * 1000;
    return roundedOffer;
}

export const advanceRound = (gameState) => {
    return {
        ...gameState,
        roundNumber: gameState.roundNumber + 1,
        openedThisRound: 0,
    }
}

// 4. decisions

export const handleDealDecision = (gameState, decision) => {
    if (gameState.phase !== "banker") return gameState;
    if (decision === 'deal') {
        return {
            ...gameState,
            phase: "gameOver",
            gameOver: true,
            finalWinnings: gameState.bankerOffer,
            bankerOffer: null,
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

// 5. small helpers 

export const getPlayerCaseValue = (gameState) => {
    const playerCase = gameState.cases.find(
        c => c.caseNumber === gameState.playerCase
    );
    return playerCase?.value;
};


// TODO
// export const swapCase = () => {
// }

// TODO: mode reducer to frontend when API is wired
export const gameReducer = (state, action) => {
    switch (action.type) {
        case "OPEN_CASE":
            const newState = openCase(state, action.caseNumber);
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
