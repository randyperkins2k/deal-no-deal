
// =========================
// 1. IMPORTS
// =========================

import { MONEY_VALUES } from "./constants.js";
import shuffle from "./shuffle.js";


// =========================
// 2. GAME INITIALIZATION
// =========================

export function createGame() {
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
    };
}


// =========================
// 3. CORE GAME LOGIC
// =========================

// OPEN CASE
export function openCase(gameState, caseNumber) {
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
    );

    const updatedOpenedCases = [...gameState.openedCases, caseNumber];

    const openedThisRound = gameState.openedThisRound + 1;

    const requiredThisRound = gameState.casesPerRound[gameState.roundNumber - 1] ?? 0;

    const bankerReady = openedThisRound >= requiredThisRound;

    const nextPhase = bankerReady ? "banker" : "opening";

    return {
        ...gameState,
        cases: updatedCases,
        remainingValues: updatedRemainingValues,
        openedCases: updatedOpenedCases,
        openedThisRound,
        bankerOffer: null,
        phase: nextPhase
    };
}


// BANKER OFFER
export function calculateOffer(gameState) {
    const { remainingValues, roundNumber } = gameState;

    if (remainingValues.length === 0) return 0;

    const sum = remainingValues.reduce((acc, val) => acc + val, 0);
    const ev = sum / remainingValues.length;

    const multiplier = Math.min(0.4 + roundNumber * 0.1, 0.95);

    const rawOffer = ev * multiplier;

    return Math.round(rawOffer / 1000) * 1000;
}


// ADVANCE ROUND
export function advanceRound(gameState) {
    return {
        ...gameState,
        roundNumber: gameState.roundNumber + 1,
        openedThisRound: 0
    };
}


// =========================
// 4. DECISION HANDLING
// =========================

// SELECT PLAYER CASE
export function selectPlayerCase(gameState, caseNumber) {
    const caseObj = gameState.cases.find(c => c.caseNumber === caseNumber);

    if (gameState.playerCase !== null || !caseObj) {
        return gameState;
    }

    return {
        ...gameState,
        playerCase: caseNumber
    };
}


// DEAL / NO DEAL
export function makeDecision(gameState, decision) {
    if (gameState.phase !== "banker") return gameState;

    if (decision === "deal") {
        return {
            ...gameState,
            phase: "gameOver",
            gameOver: true,
            finalWinnings: gameState.bankerOffer,
            bankerOffer: null
        };
    }

    if (decision === "noDeal") {
        const nextState = advanceRound(gameState);

        return {
            ...nextState,
            bankerOffer: null,
            phase: "opening"
        };
    }

    return gameState;
}


// =========================
// 5. HELPERS
// =========================

export function getPlayerCaseValue(gameState) {
    const playerCase = gameState.cases.find(
        c => c.caseNumber === gameState.playerCase
    );

    return playerCase?.value;
}