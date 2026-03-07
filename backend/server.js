
const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
app.use(cors());
app.use(express.json());

const db = new Database("games.db");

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

app.get("/games", (req, res) => {
    const games = db.prepare("SELECT * FROM games ORDER BY id DESC").all();
    res.json(games);
})

app.post("/games", (req, res) => {
    const { winnings, playerCase, bankerOffer, actionLog } = req.body;

    const result = db.prepare(`
        INSERT INTO games (winnings, playerCase, bankderOffer, actionLog)
        VALUES (?, ?, ?, ?)
    `).run(
        winnings,
        playerCase,
        bankerOffer,
        JSON.stringify(actionLog)
    );

    res.json({ success: true, id: result.lastInsertRowid });
})

app.listen(3301, () => {
    console.log("API running on http://localhost:3001");
});