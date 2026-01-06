const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, (req, res) => {
  db.query("SELECT * FROM queues", (err, result) => {
    res.json(result);
  });
});

router.post("/", auth, (req, res) => {
  const { patient_name } = req.body;
  db.query(
    "INSERT INTO queues (patient_name, status) VALUES (?, 'waiting')",
    [patient_name]
  );
  res.json({ message: "Queue created" });
});

router.put("/:id", auth, (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE queues SET status=? WHERE id=?",
    [status, req.params.id]
  );
  res.json({ message: "Queue updated" });
});

router.delete("/:id", auth, (req, res) => {
  db.query("DELETE FROM queues WHERE id=?", [req.params.id]);
  res.json({ message: "Queue deleted" });
});

module.exports = router;
