
// const style = {
//     backgroundColor: isOpened
//         ? 'gray'
//         : isPlayerCase
//             ? 'gold'
//             : 'blue'
// };
// <button style={style}></button>

// in App.jsx
{/* <Case
  caseNumber={3}
  onSelect={handleSelectCase} // passing prop - a function.
  onOpen={handleOpenCase}
/> */}

// then inside Case.jsx, we call:
// onSelect(caseNumber); // this calls handleSelectCase on caseNumber.

// onSelect, onOpen: “Child calls parent via callback prop” 
// State lives in parent → logic lives in parent → child triggers it.

// import './Case.css';

// stateless functional (React) component
export const Case = ({
    caseNumber, // destructured component props - input from parent
    value,
    isOpened,
    isPlayerCase,
    playerCase,
    onSelect, // “Child calls parent via callback prop” (see Case above from App.jsx)
    onOpen // State lives in parent → logic lives in parent → child triggers it.

}) => {
    // event/click handler (event callback)
    const handleClick = () => {
        if (isOpened) return; // guard clause

        if (!playerCase) {
            onSelect(caseNumber);
            return;
        }
        if (!isPlayerCase) {
            onOpen(caseNumber);
        }
    }

    // dynamic class composition (conditional class rendering w/ template literal)
    const className = `
        case
        ${isOpened ? 'opened' : ''}
        ${isPlayerCase ? 'player' : ''}
    `;

    // component render output (JSX)
    return (
        // JSX/DOM element
        <button
            className={className}

            // React uses synthetic events which wrap real browser events
            onClick={handleClick} // synthetic event binding/event prop/listener
            disabled={isOpened} // conditional attribute/boolean prop 
        >
            {isOpened ? `$${value}` : caseNumber}
        </button> // (line above) conditional/ternary render 
    )
}