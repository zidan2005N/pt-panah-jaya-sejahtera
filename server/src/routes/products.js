import { Router } from 'express';
import { pool } from '../config/db.js';
import { fallbackProducts } from '../data/fallbackData.js';

const router = Router();

function normalizeProduct(row) {
  const parseJson = (val) => {
    if (Array.isArray(val)) return val;
    if (typeof val === 'string') {
      try {
        return JSON.parse(val);
      } catch {
        return [];
      }
    }
    return [];
  };

  return {
    ...row,
    applications: parseJson(row.applications),
    features: parseJson(row.features),
    gallery: row.gallery ? parseJson(row.gallery) : null,
    is_featured: Boolean(row.is_featured)
  };
}

// GET /api/products?category=...&search=...
router.get('/', async (req, res) => {
  const { category, search } = req.query;

  try {
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      sql += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      sql += ' AND (name LIKE ? OR short_description LIKE ? OR sub_category LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    sql += ' ORDER BY is_featured DESC, id ASC';

    const [rows] = await pool.query(sql, params);
    return res.json({
      source: 'mysql',
      data: rows.map(normalizeProduct)
    });
  } catch {
    let items = [...fallbackProducts];
    if (category && category !== 'All') {
      items = items.filter((p) => p.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          (p.sub_category && p.sub_category.toLowerCase().includes(q))
      );
    }
    return res.json({ source: 'memory-fallback', data: items });
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  const { slug } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE slug = ? LIMIT 1', [slug]);
    if (!rows.length) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json({ source: 'mysql', data: normalizeProduct(rows[0]) });
  } catch {
    const found = fallbackProducts.find((p) => p.slug === slug);
    if (!found) return res.status(404).json({ message: 'Product not found' });
    return res.json({ source: 'memory-fallback', data: found });
  }
});

// POST /api/products (Admin create)
router.post('/', async (req, res) => {
  const {
    name,
    category,
    sub_category,
    short_description,
    full_description,
    pressure_rating,
    size_range,
    temperature_range,
    standards,
    applications = [],
    features = [],
    image_url,
    is_featured = false
  } = req.body;

  if (!name || !category || !short_description) {
    return res.status(400).json({ message: 'Name, category, and short_description are required.' });
  }

  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Date.now().toString().slice(-4);

  try {
    const [result] = await pool.query(
      `INSERT INTO products (
        slug, name, category, sub_category, short_description, full_description,
        pressure_rating, size_range, temperature_range, standards, applications, features, image_url, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        name,
        category,
        sub_category || null,
        short_description,
        full_description || short_description,
        pressure_rating || 'Project Specific',
        size_range || 'Custom',
        temperature_range || 'Standard Industrial',
        standards || 'ASME / API',
        JSON.stringify(applications),
        JSON.stringify(features),
        image_url || 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
        is_featured ? 1 : 0
      ]
    );
    return res.status(201).json({ source: 'mysql', id: result.insertId, slug });
  } catch (err) {
    return res.status(503).json({
      message: 'MySQL database must be running to create products.',
      error: err.message
    });
  }
});

export default router;
