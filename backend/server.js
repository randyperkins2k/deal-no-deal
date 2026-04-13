
// ES modules - import { ... } from "./game.js"
// --> to use ES requires modifying package.json

// commonJS - better for Node backends
const express = require("express"); // creates API server
const cors = require("cors"); // allows React to talk to backend 
const Database = require("better-sqlite3"); // Node interacts with SQLite

const app = express(); // create Express app (app = API server)
// middleware runs before requests reach routes
app.use(cors());
app.use(express.json()); // lets server read JSON from React

/* example React request:
    fetch("/games", {
    method: "POST",
    body: JSON.stringify(data)
    }) */

const db = new Database("games.db"); // create db. games.db opens/creates file.

// 'CREATE...' - runs sql 
db.prepare(`
  CREATE TABLE IF NOT EXISTS games ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    winnings INTEGER,
    playerCase INTEGER,
    bankerOffer INTEGER,
    actionLog TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

// API endpoint created. localhost/games - runs this code.
app.get("/games", (req, res) => {
  // grabs all games, all rows
  const games = db.prepare("SELECT * FROM games ORDER BY id DESC").all();

  const parsedGames = games.map(g => ({
    ...g,
    actionLog: JSON.parse(g.actionLog)
  }));

  res.json(parsedGames); // sends data back to browser
});
/* example response:
[
  {
    "id": 3,
    "winnings": 500,
    "playerCase": 12,
    "bankerOffer": 400
  }
]  */

// POST route - saving a game. runs when React sends data back to server.
// ex: POST /games
// body: { "winnings": 200, ... }
app.post("/games", (req, res) => {
  // extract data from request - pulls from incoming JSON
  const { winnings, playerCase, bankerOffer, actionLog } = req.body;

  // insert into db, save to sqlite 
  const result = db.prepare(`
        INSERT INTO games (winnings, playerCase, bankerOffer, actionLog)
        VALUES (?, ?, ?, ?)
    `).run(
    winnings,
    playerCase,
    bankerOffer,
    JSON.stringify(actionLog) // sqlite stores as text (not objects)
  );

  res.json({ success: true, id: result.lastInsertRowid }); // send confirmation
})

app.delete("/games/:id", (req, res) => {
  db.prepare("DELETE FROM games WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// start server - listen for reqs on port 3301
app.listen(3301, () => {
  console.log("API running on http://localhost:3301");
});

