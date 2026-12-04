import cors from 'cors';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function readMessages() {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function saveMessage(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readMessages();
  existing.push(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'sabari-portfolio-api',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req, res) => {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid name (2–100 characters).' });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (message.length < 10 || message.length > 2000) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter a message between 10 and 2000 characters.',
      });
    }

    const entry = {
      id: Date.now().toString(36),
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    };

    await saveMessage(entry);

    return res.status(201).json({
      ok: true,
      message: 'Thanks for reaching out! Your message has been saved.',
      id: entry.id,
    });
  } catch (err) {
    console.error('Failed to save contact message:', err);
    return res.status(500).json({
      ok: false,
      error: 'Something went wrong while saving your message. Please try again.',
    });
  }
}
);

// Serve built React app in production if dist/ exists
app.use(express.static(DIST_DIR));
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) {
    return next();
  }
  const indexFile = path.join(DIST_DIR, 'index.html');
  res.sendFile(indexFile, (err) => {
    if (err) {
      res.status(404).send('Not found');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
