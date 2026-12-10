// Central error handler keeps unexpected server errors in a consistent JSON format.
function errorHandler(error, req, res, next) {
  console.error(error);
  if (res.headersSent) return next(error);
  return res.status(500).json({
    success: false,
    message: 'Internal server error. Please try again later.'
  });
}

module.exports = errorHandler;
