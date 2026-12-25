import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { StardewBridgeEngine } from './bridge-engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number.parseInt(process.env.PORT || '3000', 10);
const HOST = '0.0.0.0';

const app = express();
const engine = new StardewBridgeEngine();

app.use(express.json({ limit: '100kb' }));

app.post(['/stardew', '/stardew/'], (req, res) => {
  const result = engine.enqueue(req.body || {});
  if (!result.ok) {
    return res.status(400).json({ status: 'error', error: result.error });
  }
  return res.json({ status: 'ok', queued: result.queued });
});

app.all(['/stardew', '/stardew/'], (_req, res) => {
  res.status(405).json({ status: 'error', error: 'Method Not Allowed' });
});

app.get('/api/state', (_req, res) => {
  res.json(engine.getState());
});

app.get('/api/config', (_req, res) => {
  res.json(engine.config);
});

app.post('/api/config', (req, res) => {
  const updated = engine.updateConfig(req.body || {});
  res.json(updated);
});

app.get('/api/catalog', (_req, res) => {
  res.json(engine.getCatalog());
});

app.post('/api/overlay/toggle', (_req, res) => {
  engine.showOverlay = !engine.showOverlay;
  res.json({ showOverlay: engine.showOverlay });
});

app.post('/api/reset', (_req, res) => {
  engine.reset();
  res.json({ status: 'ok', state: engine.getState() });
});

app.use(express.static(path.join(__dirname, 'public')));

app.use((err, _req, res, _next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 'error', error: 'Invalid JSON body' });
  }
  return res.status(500).json({ status: 'error', error: 'Internal server error' });
});

app.listen(PORT, HOST, () => {
  console.log(`Stardew HTTP Bridge listening on http://${HOST}:${PORT} (POST /stardew/)`);
});
