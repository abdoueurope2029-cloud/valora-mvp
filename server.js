const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("./db.sqlite");

// USERS TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE
  )
`);

// POSTS TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    content TEXT,
    price TEXT,
    type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// SERVE FRONTEND
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// LOGIN / REGISTER
app.post("/login", (req, res) => {
    const { email } = req.body;

    db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
        if (user) return res.json(user);

        db.run(
            "INSERT INTO users (email) VALUES (?)",
            [email],
            function () {
                res.json({ id: this.lastID, email });
            }
        );
    });
});

// GET POSTS
app.get("/posts", (req, res) => {
    db.all(
        `SELECT posts.*, users.email 
     FROM posts 
     LEFT JOIN users ON users.id = posts.user_id
     ORDER BY posts.id DESC`,
        [],
        (err, rows) => res.json(rows)
    );
});

// CREATE POST
app.post("/posts", (req, res) => {
    const { content, price, type, user_id } = req.body;

    db.run(
        `INSERT INTO posts (content, price, type, user_id)
     VALUES (?, ?, ?, ?)`,
        [content, price, type, user_id],
        function () {
            res.json({ id: this.lastID });
        }
    );
});

app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
