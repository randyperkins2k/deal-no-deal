import React, { useReducer } from 'react';

import { initializeGame, openCase, selectPlayerCase } from '../engine/gameEngine.js'
import { calculateOffer, advanceRound } from '../engine/banker.js'

import { CaseGrid } from './CaseGrid';
import { MoneyBoard } from './MoneyBoard';
import { BankerPanel } from './BankerPanel';

/* first React file 
  - initialize game state
  - hold React state
  - pass state + handlers to children
*/
const gameReducer = (state, action) => {
  switch (action.type) {
    case "SELECT_CASE":
      return {
        ...selectPlayerCase(state, action.caseNumber),
        actionLog: [
          ...state.actionLog,
          { type: "SELECT_CASE", caseNumber: action.caseNumber }
        ]
      };

    case "OPEN_CASE":
      return {
        ...openCase(state, action.caseNumber),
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
    default:
      return state;
  }
}

const App = () => {

  // initialize game once
  const [gameState, dispatch] = useReducer(
    gameReducer,
    null,
    initializeGame
  );

  // handle selecting player case 
  const handleSelectPlayerCase = (caseNumber) => {
    dispatch({
      type: "SELECT_CASE",
      caseNumber
    });
  }

  // handle opening a case 
  const handleOpenCase = (caseNumber) => {
    dispatch({
      type: "OPEN_CASE",
      caseNumber
    });
  }

  // handle banker call
  const handleBankerCall = () => {
    const offer = calculateOffer(gameState);

    setGameState({
      ...gameState,
      currentOffer: offer
    });
  }

  // handle advancing round
  const handleAdvanceRound = () => {
    const newState = advanceRound(gameState);
    setGameState(newState);
  }

  return (
    <div>
      <pre>{JSON.stringify(gameState.actionLog, null, 2)}</pre>
      <h1 style={{ color: 'red', fontSize: '40px' }}>
        deal / no deal
      </h1>
      <MoneyBoard remainingValues={gameState.remainingValues} />
      <CaseGrid
        cases={gameState.cases}
        playerCase={gameState.playerCase}
        onSelect={handleSelectPlayerCase}
        onOpen={handleOpenCase}
      />
      <BankerPanel
        phase={gameState.phase}
        offer={gameState.bankerOffer}
        round={gameState.roundNumber}
        onDecision={(decision) =>
          dispatch({
            type: decision === "deal" ? "DEAL" : "NO_DEAL"
          })
        }
      />
    </div>
  )
}

export default App;

