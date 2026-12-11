import { Router } from 'express';
import { pool } from '../config/db.js';
import { fallbackInquiries } from '../data/fallbackData.js';

const router = Router();

// GET /api/inquiries (Admin view)
router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    return res.json({ source: 'mysql', data: rows });
  } catch {
    return res.json({ source: 'memory-fallback', data: fallbackInquiries });
  }
});

// POST /api/inquiries (Submit RFQ / Contact form)
router.post('/', async (req, res) => {
  const {
    company_name,
    contact_person,
    email,
    phone,
    industry,
    service_interest,
    product_reference,
    urgency = 'Normal',
    message
  } = req.body;

  if (!company_name || !contact_person || !email || !message) {
    return res.status(400).json({
      message: 'Company name, contact person, email, and inquiry message are required.'
    });
  }

  const inquiry_code = `RFQ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

  try {
    const [result] = await pool.query(
      `INSERT INTO inquiries (
        inquiry_code, company_name, contact_person, email, phone,
        industry, service_interest, product_reference, urgency, message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        inquiry_code,
        company_name.trim(),
        contact_person.trim(),
        email.trim(),
        phone ? phone.trim() : null,
        industry || null,
        service_interest || null,
        product_reference || null,
        ['Normal', 'Planned Turnaround', 'Emergency 24/7'].includes(urgency) ? urgency : 'Normal',
        message.trim()
      ]
    );

    return res.status(201).json({
      source: 'mysql',
      message: 'Inquiry received and saved to MySQL database.',
      data: {
        id: result.insertId,
        inquiry_code,
        status: 'New'
      }
    });
  } catch {
    const newEntry = {
      id: fallbackInquiries.length + 1,
      inquiry_code,
      company_name: company_name.trim(),
      contact_person: contact_person.trim(),
      email: email.trim(),
      phone: phone || null,
      industry: industry || null,
      service_interest: service_interest || null,
      product_reference: product_reference || null,
      urgency,
      message: message.trim(),
      status: 'New',
      created_at: new Date().toISOString()
    };
    fallbackInquiries.unshift(newEntry);

    return res.status(201).json({
      source: 'memory-fallback',
      message: 'Inquiry received (stored temporarily in memory because MySQL service is offline).',
      data: {
        id: newEntry.id,
        inquiry_code,
        status: 'New'
      }
    });
  }
});

// PATCH /api/inquiries/:id/status (Admin update status)
router.patch('/:id/status', async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const allowed = ['New', 'Reviewed', 'Quoted', 'Closed'];

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value.' });
  }

  try {
    const [result] = await pool.query('UPDATE inquiries SET status = ? WHERE id = ?', [status, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }
    return res.json({ source: 'mysql', data: { id, status } });
  } catch {
    const target = fallbackInquiries.find((i) => i.id === id);
    if (!target) return res.status(404).json({ message: 'Inquiry not found.' });
    target.status = status;
    return res.json({ source: 'memory-fallback', data: { id, status } });
  }
});

export default router;
