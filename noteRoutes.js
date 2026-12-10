const express = require('express');
const controller = require('../controllers/noteController');
const { validateNote } = require('../middleware/validateNote');

const router = express.Router();

router.route('/')
  .get(controller.getAllNotes)
  .post(validateNote, controller.createNote);

router.route('/:id')
  .get(controller.getNoteById)
  .put(validateNote, controller.updateNote)
  .delete(controller.deleteNote);

module.exports = router;
