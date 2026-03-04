import React, { useState } from 'react';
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

const App = () => {

  // initialize game once
  const [gameState, setGameState] = useState(initializeGame());

  // handle selecting player case 
  const handleSelectPlayerCase = (caseNumber) => {
    const newState = selectPlayerCase(gameState, caseNumber);
    setGameState(newState);
  }

  // handle opening a case 
  const handleOpenCase = (caseNumber) => {
    const newState = openCase(gameState, caseNumber);
    setGameState(newState);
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
        offer={gameState.currentOffer}
        round={gameState.roundNumber}
        onCallBanker={handleBankerCall}
        onNextRound={handleAdvanceRound}
      />
    </div>
  )
}

export default App;

