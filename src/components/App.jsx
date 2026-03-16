import React, { useReducer, useEffect } from 'react';

import { initializeGame } from '../engine/gameEngine.js'

import { CaseGrid } from './CaseGrid';
import { MoneyBoard } from './MoneyBoard';
import { BankerPanel } from './BankerPanel';
import GameHistory from './GameHistory.jsx';
import { gameReducer } from '../state/gameReducer.js';
/* first React file 
  - initialize game state
  - hold React state
  - pass state + handlers to children
*/

const saveGame = async (gameState) => {
  await fetch("http://localhost:3301/games", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      winnings: gameState.finalWinnings,
      playerCase: gameState.playerCase,
      bankerOffer: gameState.bankerOffer,
      actionLog: gameState.actionLog
    })
  })
}

const App = () => {

  // initialize game once
  const [gameState, dispatch] = useReducer(
    gameReducer,
    null,
    initializeGame
  );

  useEffect(() => {
    console.log("GAME STATE:", gameState);

    if (gameState?.phase === "finished") {
      saveGame(gameState);
    }
  }, [gameState])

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
  // const handleBankerCall = () => {
  //   const offer = calculateOffer(gameState);

  //   dispatch({
  //     type: "SET_OFFER",
  //     offer
  //   });
  // }

  // // handle advancing round
  // const handleAdvanceRound = () => {
  //   dispatch({
  //     type: "ADVANCE_ROUND"
  //   });
  // }

  const DEBUG = false;

  return (
    <div>

      {DEBUG && (
        <pre>{JSON.stringify(gameState.actionLog, null, 2)}</pre>
      )}

      <h1 style={{ color: 'red', fontSize: '40px' }}>
        deal / no deal
      </h1>
      <MoneyBoard remainingValues={gameState.remainingValues} />
      <CaseGrid
        cases={gameState.cases}
        playerCase={gameState.playerCase}
        openedCases={gameState.openedCases}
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
      <GameHistory />
    </div>
  )
}

export default App;

