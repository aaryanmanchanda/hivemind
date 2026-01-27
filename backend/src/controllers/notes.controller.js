const notesService = require("../services/notes.service");

exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.userId;

    const note = await notesService.createNote(userId, title, content);
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getNotes = async (req, res) => {
  const userId = req.user.userId;
  const notes = await notesService.getNotes(userId);
  res.json(notes);
};

exports.getNoteById = async (req, res) => {
  const userId = req.user.userId;
  const note = await notesService.getNoteById(userId, req.params.id);

  if (!note) return res.status(404).json({ error: "Not found" });
  res.json(note);
};

exports.updateNote = async (req, res) => {
  const userId = req.user.userId;
  const { title, content } = req.body;

  const note = await notesService.updateNote(userId, req.params.id, title, content);
  res.json(note);
};

exports.deleteNote = async (req, res) => {
  const userId = req.user.userId;
  await notesService.deleteNote(userId, req.params.id);
  res.status(204).send();
};

