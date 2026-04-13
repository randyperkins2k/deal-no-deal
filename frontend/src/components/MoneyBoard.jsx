
/* derived state 
- we are not storing value.isEliminated
- instead it is computed dynamically
    isRemaining = remainingValues.includes(value)

-- the ui asks:
  | "based on current state, what should I render?"
  | not: "what did I store before?"
*/

/* insight
we are surprised because we are still thinking:
    “When a case opens, we should change the board.”
but in React the mindset is:
    “When state changes, everything re-renders automatically.”
the board isn’t being manually updated. it’s re-evaluated.
that’s the paradigm shift.
*/
import { MONEY_VALUES } from "../engine/constants";

export const MoneyBoard = ({ remainingValues }) => {
    return (
        <div className="money-board">
            {MONEY_VALUES.map((value) => {

                // .includes - true if value is in array, otherwise false
                // checks if a particular value is still in remainingValues
                // we need this logic for React:
                // map(value → return JSX based on state)
                // Each value independently decides its own class. That’s 
                // declarative rendering.
                // it is saying: 'describe what UI looks like given the state 
                // we cannont mutate DOM nodes all at once
                const isRemaining = remainingValues.includes(value);

                return (

                    // If isRemaining === true → show normal
                    // If false → apply eliminated CSS class 
                    // 'className...': if not remaining => add CSS class 'eliminated'
                    // That’s how the board visually grays out eliminated money.
                    // Why Don’t We Assign Eliminated When Case Is Opened?
                    //  --> this would mix UI and engine state
                    <div
                        key={value}
                        className={`money-value ${isRemaining ? '' : 'eliminated'}`}
                    >
                        ${value}
                    </div>
                );
            })}
        </div>
    );
};