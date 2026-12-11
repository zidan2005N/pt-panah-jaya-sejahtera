import { Router } from 'express';
import { pool } from '../config/db.js';
import { fallbackProjects } from '../data/fallbackData.js';

const router = Router();

function normalizeProject(row) {
  let deliverables = row.deliverables;
  if (typeof deliverables === 'string') {
    try {
      deliverables = JSON.parse(deliverables);
    } catch {
      deliverables = [];
    }
  }
  return {
    ...row,
    deliverables: Array.isArray(deliverables) ? deliverables : [],
    is_featured: Boolean(row.is_featured)
  };
}

// GET /api/projects?sector=...&service=...
router.get('/', async (req, res) => {
  const { sector, service } = req.query;
  try {
    let sql = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (sector && sector !== 'All') {
      sql += ' AND client_sector = ?';
      params.push(sector);
    }
    if (service && service !== 'All') {
      sql += ' AND service_type = ?';
      params.push(service);
    }

    sql += ' ORDER BY year DESC, id ASC';

    const [rows] = await pool.query(sql, params);
    return res.json({ source: 'mysql', data: rows.map(normalizeProject) });
  } catch {
    let items = [...fallbackProjects];
    if (sector && sector !== 'All') {
      items = items.filter((p) => p.client_sector === sector);
    }
    if (service && service !== 'All') {
      items = items.filter((p) => p.service_type === service);
    }
    return res.json({ source: 'memory-fallback', data: items });
  }
});

export default router;
