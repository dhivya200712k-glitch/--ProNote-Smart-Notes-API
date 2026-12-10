const express = require('express');
const noteRoutes = require('./routes/noteRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse JSON bodies and add a small security-related header.
app.use(express.json({ limit: '100kb' }));
app.disable('x-powered-by');

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to ProNote – Smart Notes API',
    endpoints: {
      health: '/api/health',
      notes: '/api/notes'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'ProNote API is running.' });
});

app.use('/api/notes', noteRoutes);

// Return JSON for unknown routes.
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ProNote API is running at http://localhost:${PORT}`);
    console.log('Press Ctrl + C to stop the server.');
  });
}

module.exports = app;
