const express = require("express");

const router = express.Router();

let notes = [
  {
    id: 1,
    title: "Shopping List",
    content: "Buy milk, eggs, and bread",
  },
];

// Get all notes
router.get("/", (req, res) => {
  res.json(notes);
});

// Add a note
router.post("/", (req, res) => {
  const { title, content } = req.body;

  const newNote = {
    id: Date.now(),
    title,
    content,
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

// Delete a note
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  notes = notes.filter((note) => note.id !== id);

  res.json({ message: "Note deleted" });
});

module.exports = router;