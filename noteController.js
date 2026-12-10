const { randomUUID } = require('crypto');
const { readNotes, writeNotes } = require('../utils/noteStore');

// GET /api/notes - Return every note.
function getAllNotes(req, res, next) {
  try {
    const notes = readNotes();
    return res.status(200).json({ success: true, count: notes.length, data: notes });
  } catch (error) { next(error); }
}

// GET /api/notes/:id - Return one note by its unique ID.
function getNoteById(req, res, next) {
  try {
    const note = readNotes().find((item) => item.id === req.params.id);
    if (!note) return res.status(404).json({ success: false, message: 'Note not found.' });
    return res.status(200).json({ success: true, data: note });
  } catch (error) { next(error); }
}

// POST /api/notes - Create and save a new note.
function createNote(req, res, next) {
  try {
    const notes = readNotes();
    const now = new Date().toISOString();
    const note = {
      id: randomUUID(),
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      category: req.body.category.trim(),
      status: req.body.status || 'active',
      createdAt: now,
      updatedAt: now
    };
    notes.unshift(note);
    writeNotes(notes);
    return res.status(201).json({ success: true, message: 'Note created successfully.', data: note });
  } catch (error) { next(error); }
}

// PUT /api/notes/:id - Update an existing note. All four fields are accepted.
function updateNote(req, res, next) {
  try {
    const notes = readNotes();
    const index = notes.findIndex((item) => item.id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Note not found.' });

    const current = notes[index];
    const updated = {
      ...current,
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      category: req.body.category.trim(),
      status: req.body.status || current.status,
      updatedAt: new Date().toISOString()
    };
    notes[index] = updated;
    writeNotes(notes);
    return res.status(200).json({ success: true, message: 'Note updated successfully.', data: updated });
  } catch (error) { next(error); }
}

// DELETE /api/notes/:id - Remove a note.
function deleteNote(req, res, next) {
  try {
    const notes = readNotes();
    const index = notes.findIndex((item) => item.id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Note not found.' });
    const [deletedNote] = notes.splice(index, 1);
    writeNotes(notes);
    return res.status(200).json({ success: true, message: 'Note deleted successfully.', data: deletedNote });
  } catch (error) { next(error); }
}

module.exports = { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
