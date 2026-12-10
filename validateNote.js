const ALLOWED_STATUSES = ['active', 'archived'];

function validateNote(req, res, next) {
  const { title, description, category, status } = req.body || {};
  const errors = [];

  if (typeof title !== 'string' || !title.trim()) {
    errors.push('title is required and must be a non-empty string.');
  } else if (title.trim().length > 100) {
    errors.push('title must be 100 characters or fewer.');
  }

  if (typeof description !== 'string' || !description.trim()) {
    errors.push('description is required and must be a non-empty string.');
  } else if (description.trim().length > 5000) {
    errors.push('description must be 5000 characters or fewer.');
  }

  if (typeof category !== 'string' || !category.trim()) {
    errors.push('category is required and must be a non-empty string.');
  } else if (category.trim().length > 40) {
    errors.push('category must be 40 characters or fewer.');
  }

  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${ALLOWED_STATUSES.join(', ')}.`);
  }

  if (errors.length) {
    return res.status(400).json({ success: false, message: 'Validation failed.', errors });
  }
  next();
}

module.exports = { validateNote, ALLOWED_STATUSES };
