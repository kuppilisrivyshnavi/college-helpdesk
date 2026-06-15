const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("College Helpdesk API Running");
});

app.get("/api/faqs", (req, res) => {
  db.query(
    "SELECT * FROM faqs",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

app.post("/api/questions", (req, res) => {
  const { question } = req.body;

  const sql =
    "INSERT INTO queries (question) VALUES (?)";

  db.query(
    sql,
    [question],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "Question submitted successfully"
      });
    }
  );
});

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

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});