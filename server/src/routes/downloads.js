import { Router } from 'express';
import { pool } from '../config/db.js';
import { fallbackDownloads } from '../data/fallbackData.js';

const router = Router();

// GET /api/downloads
router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM downloads ORDER BY id ASC');
    return res.json({ source: 'mysql', data: rows });
  } catch {
    return res.json({ source: 'memory-fallback', data: fallbackDownloads });
  }
});

// POST /api/downloads/:id/track
router.post('/:id/track', async (req, res) => {
  const id = Number(req.params.id);
  try {
    await pool.query('UPDATE downloads SET download_count = download_count + 1 WHERE id = ?', [id]);
    const [rows] = await pool.query('SELECT id, download_count FROM downloads WHERE id = ?', [id]);
    return res.json({ source: 'mysql', data: rows[0] || { id, download_count: 1 } });
  } catch {
    const item = fallbackDownloads.find((d) => d.id === id);
    if (item) item.download_count += 1;
    return res.json({
      source: 'memory-fallback',
      data: item ? { id: item.id, download_count: item.download_count } : { id, download_count: 1 }
    });
  }
});

export default router;
