import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testDbConnection, ensureTablesAndSeed } from './config/db.js';
import productsRouter from './routes/products.js';
import projectsRouter from './routes/projects.js';
import downloadsRouter from './routes/downloads.js';
import inquiriesRouter from './routes/inquiries.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 5001);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true
  })
);
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  const dbStatus = await testDbConnection();
  res.json({
    status: 'ok',
    service: 'PT. Panah Jaya Sejahtera API',
    mysql: dbStatus
  });
});

app.use('/api/products', productsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/downloads', downloadsRouter);
app.use('/api/inquiries', inquiriesRouter);

// Serve built React frontend in production (after running `npm run build`)
const clientDistDir = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(path.join(clientDistDir, 'index.html'))) {
  app.use(express.static(clientDistDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDistDir, 'index.html'));
  });
}

app.listen(PORT, async () => {
  console.log(`🚀 PJS server running on http://localhost:${PORT}`);
  await ensureTablesAndSeed();
});
