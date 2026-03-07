
/* approach
- define what BankerPanel is used for 
- define what props it needs
- write component
- wire it into App
- trace the banker interaction loop

1. presentational component, displays offer, round number,
has deal/no deal buttons, calls parent callbacks. it does not calculate 
offers, advance rounds, or modify game state.
2. props: offer, round, isGameOver, onDeal, onNoDeal
in app we will render:
    < BankerPanel
        offer={currentOffer}
        round={game.round}
        isGameOver={game.isGameOver}
        onDeal={handleDeal}
        onNoDeal={handleNoDeal}
    />
3. (below)
4. wire in App.jsx:
    const [game, setGame] = useState(initializeGame());
    const [currentOffer, setCurrentOffer] = useState(null);
- when banker calls:
    // after certain number of cases opened
    const handleBankerCall = () => {
        const offer = calculateOffer(game);
        setCurrentOffer(offer);
    };
    // handle deal
    const handleDeal = () => {
        setGame({
            ...game,
            isGameOver: true,
            acceptedOffer: currentOffer
        });
    };
    // handle no deal
    const handleNoDeal = () => {
        const newGame = advanceRound(game);
        setGame(newGame);
        setCurrentOffer(null);
    };

Full Banker Flow Trace
    1.	Player opens enough cases
    2.	App decides it’s banker time
    3.	App calls handleBankerCall
    4.	calculateOffer(game) runs (pure engine logic)
    5.	setCurrentOffer(offer)
    6.	BankerPanel now renders offer
    7.	Player clicks “Deal”
    8.	onDeal() runs
    9.	App updates state → game over
    10.	Re-render
*/

/* the line "{offer !== null &&.." below:
- returns first falsy value or last value if all is truthy
- true && 'hello' // returns 'hello'
- false && 'hello' // returns false
- null && 'hello' // returns null
-- && does not return true/false 
- condition && expression
    - if condition is truthy -> return expression
    - if condition is falsy -> return condition 

- React will render: strings, #s, JSX elements
- it will not render: false, null, undefined
Thus this pattern: {condition && <SomeComponent />}
    - if condition is true --> render component
    - if condition is false --> render nothing

1. offer !== null --> if there is an offer, render bank offer text,
and maybe the buttons. if offer === null, render nothing
- before banker calls: no offer section visible

2. nested condition: {!isGameOver && ( ...buttons... )}
- this means if game is not over, render deal/no deal buttons

Summary:
    - offer exists
    - game still active -> show buttons
    - if game is over -> hide buttons

written imperatively:
    if (offer !== null) {
    render offer text
    if (!isGameOver) {
        render buttons
    }
    }
    if (isGameOver) {
    render "Game Over"
    } 

reason for syntax:
- we cannot write 'if (condition) { <h3>stuff</h3> }
- but we can write ternary, &&, function calls
so: {condition && <Component />} 
        --> shorthand for 'only render if condition is true'
*/

export const BankerPanel = ({
    offer,
    round,
    onDeal,
    onNoDeal,
    phase
}) => {
    return (
        <div className="banker-panel">

            <h2>Round {round}</h2>

            {phase === "banker" && (
                <>
                    <h3>Bank Offer: ${offer}</h3>

                    <div className="banker-buttons">
                        <button onClick={() => onDecision("deal")}>
                            Deal
                        </button>
                        <button onClick={() => onDecision("noDeal")}>
                            No Deal
                        </button>
                    </div>
                </>
            )}

            {phase === "gameOver" && (
                <h3>Game Over</h3>
            )}
        </div>
    )
};