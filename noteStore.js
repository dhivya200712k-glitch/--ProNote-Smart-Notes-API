const fs = require('fs');
const path = require('path');

// Notes are stored in data/notes.json so they remain available after restart.
const DATA_FILE = path.join(__dirname, '..', 'data', 'notes.json');

function ensureDataFile() {
  const directory = path.dirname(DATA_FILE);
  if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]\n', 'utf8');
}

function readNotes() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const notes = JSON.parse(raw || '[]');
    if (!Array.isArray(notes)) throw new Error('The notes data must be a JSON array.');
    return notes;
  } catch (error) {
    // Do not silently overwrite a damaged data file.
    throw new Error(`Could not read notes.json: ${error.message}`);
  }
}

function writeNotes(notes) {
  ensureDataFile();
  const temporaryFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(temporaryFile, `${JSON.stringify(notes, null, 2)}\n`, 'utf8');
  fs.renameSync(temporaryFile, DATA_FILE);
}

module.exports = { readNotes, writeNotes };
