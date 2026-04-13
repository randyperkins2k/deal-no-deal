
import { openCase, selectPlayerCase, handleDealDecision } from "../engine/gameEngine";
import { calculateOffer, advanceRound } from "../engine/banker";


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