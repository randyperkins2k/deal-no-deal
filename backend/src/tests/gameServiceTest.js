// testEngine.js
import { calculateOffer, advanceRound } from './banker.js';
import { initializeGame, openCase, selectPlayerCase } from './gameEngine.js';

let game = initializeGame();

openCase(game, 3);

console.log('initial game:', game);

// player selects case 
// no mutation, new state returned always, very React-compatible
game = selectPlayerCase(game, 5);

console.log('after selecting player case:', game);

// open a few cases
game = openCase(game, 3);
game = openCase(game, 7);
game = openCase(game, 10);

console.log('after opening cases:', game);

// banker chimes in 
const offer = calculateOffer(game);

console.log('banker offer:', offer);

// advance round 
game = advanceRound(game);

console.log('after advancing round:', game);