
/* 
App - owns game state
CaseGrid - a layout component
Case - a dumb interactive unit

App
 |___ CaseGrid
        |___ Case (x26) 
CaseGrid 
- should not own state 
- should receive cases, playerCaseNumber, onSelect, onOpen
- pure presentational wrapper */

/* full data flow
- App.jsx: 
    const [game, setGame] = useState(initializeGame()); // app owns state 
- App renders:
    <CaseGrid
    cases={game.cases}
    playerCaseNumber={game.playerCaseNumber}
    onSelect={handleSelectCase}
    onOpen={handleOpenCase}
    />
- state flows down
- CaseGrid.jsx receives props from App, loops:
    cases.map(...)
    - creates 26 Case components
    - still not state change
- Case.jsx:
    - receives caseNumber, isOpened, etc.
    - renders button

- user clicks Case #5:
1. Case: onSelect(caseNumber);
    - Case does not modify state. it calls the parent's function.
2. CaseGrid: 
    - nothing happens here. it is a pass-through layer.
3. App:
    - handleSelectCase runs
    const handleSelectCase = (caseNumber) => {
        const newGame = selectPlayerCase(game, caseNumber);
        setGame(newGame);
    };
    - this calls engine logic
    - gets new immutable state 
    - calls setGame 
4. React re-render
    - setGame() triggers re-render
    - App renders again
    - new game is passed down
5. CaseGrid re-renders
    - it gets new cases
    - one of them has: isPlayerCase = true
6. Case re-renders
    - that case now receives: isPlayerCase = true
    - it changes style
    - UI updates
    - loop complete */

/* core React loop
State (App)
   ↓
Props
   ↓
UI
   ↓
User Action
   ↓
Callback to Parent
   ↓
State Update
   ↓
Re-render */

/* 
engine:
    •	Pure functions
    •	Immutable state - never modifies, always returns new state object
    •	No React inside
UI:
    •	Just rendering
    •	Just event reporting 
    
•	Presentation layer (Case, CaseGrid)
•	State layer (App)
•	Domain logic layer (engine)
*/

