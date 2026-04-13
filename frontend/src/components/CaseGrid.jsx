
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

import { Case } from "./Case";


export const CaseGrid = ({
    cases,
    playerCase,
    openedCases,
    onSelect,
    onOpen
}) => {
    return (
        <div className="case-grid">
            {cases
                .filter(c => c.caseNumber !== playerCase)
                .map((c) => (
                    <Case
                        key={c.caseNumber}
                        caseNumber={c.caseNumber}
                        value={c.value}
                        isOpened={openedCases.includes(c.caseNumber)}
                        isPlayerCase={c.caseNumber === playerCase}
                        playerCase={playerCase}
                        onSelect={onSelect}
                        onOpen={onOpen}
                    />
                ))}
        </div>
    )
};