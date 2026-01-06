const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, (req, res) => {
  db.query("SELECT * FROM patients", (err, result) => {
    res.json(result);
  });
});

router.post("/", auth, (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO patients (name) VALUES (?)", [name]);
  res.json({ message: "Patient added" });
});

router.put("/:id", auth, (req, res) => {
  const { name } = req.body;
  db.query(
    "UPDATE patients SET name=? WHERE id=?",
    [name, req.params.id]
  );
  res.json({ message: "Patient updated" });
});

router.delete("/:id", auth, (req, res) => {
  db.query("DELETE FROM patients WHERE id=?", [req.params.id]);
  res.json({ message: "Patient deleted" });
});

module.exports = router;
