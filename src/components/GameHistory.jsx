
import { useEffect, useState } from "react";

const GameHistory = () => {
    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3301/games")
            .then(res => res.json())
            .then(data => setGames(data));
    }, []);

    return (
        <div>
            <h2>Game History</h2>

            {games.length === 0 ? (
                <p>No saved games yet</p>
            ) : (
                <ul>
                    {games.map(game => (
                        <li key={game.id}>
                            Game #{game.id} - Winnings: ${game.winnings}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default GameHistory;