const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { generateStandup, generateRandomField, validateParams, VALID_ROLES, VALID_MOODS, VALID_VIBES } = require('./generator');

const app = express();

app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Limit: 120 per minute.' },
});
app.use(limiter);

app.get('/standup', (req, res) => {
  const { role, mood, vibe } = req.query;

  const errors = validateParams({ role, mood, vibe });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const standup = generateStandup({ role, mood, vibe });
  res.json(standup);
});

app.get('/standup/random', (req, res) => {
  const { role, mood, vibe } = req.query;

  const errors = validateParams({ role, mood, vibe });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const result = generateRandomField({ role, mood, vibe });
  res.json(result);
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/meta', (_req, res) => {
  res.json({
    roles: VALID_ROLES,
    moods: VALID_MOODS,
    vibes: VALID_VIBES,
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    error: 'Not found. Try GET /standup, GET /standup/random, GET /health, or GET /meta',
  });
});

// Only start listening if run directly (not imported by Vercel)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🎤 standup-as-a-service running on http://localhost:${PORT}`);
    console.log(`   Try: http://localhost:${PORT}/standup`);
  });
}

module.exports = app;
