const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   HEALTH CHECK
========================= */
app.get("/", (req, res) => {
  res.send("College Helpdesk API Running");
});

/* =========================
   FAQ ROUTES (FULL CRUD)
========================= */

// GET ALL FAQS
app.get("/api/faqs", (req, res) => {
  db.query("SELECT * FROM faqs ORDER BY id DESC", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// CREATE FAQ
app.post("/api/faqs", (req, res) => {
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ error: "Question and Answer required" });
  }

  const sql = "INSERT INTO faqs (question, answer) VALUES (?, ?)";

  db.query(sql, [question, answer], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "FAQ added successfully",
      id: result.insertId,
    });
  });
});

// UPDATE FAQ
app.put("/api/faqs/:id", (req, res) => {
  const { id } = req.params;
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ error: "Question and Answer required" });
  }

  const sql =
    "UPDATE faqs SET question = ?, answer = ? WHERE id = ?";

  db.query(sql, [question, answer, id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "FAQ updated successfully",
    });
  });
});

// DELETE FAQ
app.delete("/api/faqs/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM faqs WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "FAQ deleted successfully",
    });
  });
});

/* =========================
   STUDENT QUESTIONS ROUTES
========================= */

// CREATE QUESTION (STUDENT)
app.post("/api/questions", (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  const sql = "INSERT INTO queries (question) VALUES (?)";

  db.query(sql, [question], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Question submitted successfully",
      id: result.insertId,
    });
  });
});

// GET ALL QUESTIONS (ADMIN)
app.get("/api/questions", (req, res) => {
  db.query(
    "SELECT * FROM queries ORDER BY id DESC",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result[0];

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  });
});
/* =========================
   START SERVER
========================= */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});