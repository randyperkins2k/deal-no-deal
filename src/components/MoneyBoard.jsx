
/* derived state 
- we are not storing value.isEliminated
- instead it is computed dynamically
    isRemaining = remainingValues.includes(value)

-- the ui asks:
  | "based on current state, what should I render?"
  | not: "what did I store before?"
*/

import { MONEY_VALUES } from "../engine/constants";

export const MoneyBoard = ({ remainingValues }) => {
    return (
        <div className="money-board">
            {MONEY_VALUES.map((value) => {
                // .includes - true if value is in array, otherwise false
                // checks if a particular value is still in remainingValues
                const isRemaining = remainingValues.includes(value);

                return (
                    // If isRemaining === true → show normal
                    // If false → apply eliminated CSS class 
                    // 'className...': if not remaining => add CSS class 'eliminated'
                    // That’s how the board visually grays out eliminated money.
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