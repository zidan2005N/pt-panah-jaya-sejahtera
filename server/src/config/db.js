import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import {
  fallbackProducts,
  fallbackProjects,
  fallbackDownloads,
  fallbackInquiries
} from '../data/fallbackData.js';

dotenv.config();

function resolveDbConfig() {
  if (process.env.MYSQL_URL || process.env.DATABASE_URL) {
    const url = new URL(process.env.MYSQL_URL || process.env.DATABASE_URL);
    return {
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.replace(/^\//, '') || 'pjs_website'
    };
  }

  return {
    host: process.env.DB_HOST || process.env.MYSQLHOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306),
    user: process.env.DB_USER || process.env.MYSQLUSER || 'root',
    password: process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? '',
    database: process.env.DB_NAME || process.env.MYSQLDATABASE || 'pjs_website'
  };
}

const resolved = resolveDbConfig();

export const pool = mysql.createPool({
  ...resolved,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 4000
});

export async function testDbConnection() {
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    return { connected: true, database: resolved.database, error: null };
  } catch (err) {
    return { connected: false, database: resolved.database, error: err.message };
  }
}

export async function ensureTablesAndSeed() {
  let conn;
  try {
    conn = await pool.getConnection();

    await conn.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        slug VARCHAR(120) NOT NULL UNIQUE,
        name VARCHAR(180) NOT NULL,
        category ENUM('Repair Clamps', 'Split Sleeves', 'Encapsulation Systems', 'Chemical Injection Pumps') NOT NULL,
        sub_category VARCHAR(120) DEFAULT NULL,
        short_description TEXT NOT NULL,
        full_description TEXT NOT NULL,
        pressure_rating VARCHAR(120) DEFAULT NULL,
        size_range VARCHAR(120) DEFAULT NULL,
        temperature_range VARCHAR(120) DEFAULT NULL,
        standards VARCHAR(180) DEFAULT NULL,
        applications JSON DEFAULT NULL,
        features JSON DEFAULT NULL,
        image_url VARCHAR(500) DEFAULT NULL,
        datasheet_url VARCHAR(500) DEFAULT NULL,
        is_featured BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        client_sector VARCHAR(120) NOT NULL,
        service_type VARCHAR(120) NOT NULL,
        location VARCHAR(150) NOT NULL,
        year VARCHAR(10) NOT NULL,
        summary TEXT NOT NULL,
        deliverables JSON DEFAULT NULL,
        image_url VARCHAR(500) DEFAULT NULL,
        datasheet_url VARCHAR(500) DEFAULT NULL,
        is_featured BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS downloads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(180) NOT NULL,
        category VARCHAR(100) NOT NULL,
        description TEXT NOT NULL,
        file_name VARCHAR(180) NOT NULL,
        file_url VARCHAR(500) NOT NULL,
        file_size VARCHAR(40) NOT NULL,
        version VARCHAR(30) DEFAULT 'v1.0',
        download_count INT DEFAULT 0,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INT AUTO_INCREMENT PRIMARY KEY,
        inquiry_code VARCHAR(40) NOT NULL UNIQUE,
        company_name VARCHAR(180) NOT NULL,
        contact_person VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone VARCHAR(60) DEFAULT NULL,
        industry VARCHAR(100) DEFAULT NULL,
        service_interest VARCHAR(150) DEFAULT NULL,
        product_reference VARCHAR(180) DEFAULT NULL,
        urgency ENUM('Normal', 'Planned Turnaround', 'Emergency 24/7') DEFAULT 'Normal',
        message TEXT NOT NULL,
        status ENUM('New', 'Reviewed', 'Quoted', 'Closed') DEFAULT 'New',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    const [cols] = await conn.query("SHOW COLUMNS FROM products LIKE 'datasheet_url'");
    if (cols.length === 0) {
      await conn.query('ALTER TABLE products ADD COLUMN datasheet_url VARCHAR(500) DEFAULT NULL AFTER image_url');
    }

    const [[{ count: productCount }]] = await conn.query('SELECT COUNT(*) AS count FROM products');
    if (productCount === 0) {
      for (const p of fallbackProducts) {
        await conn.query(
          `INSERT INTO products (slug, name, category, sub_category, short_description, full_description, pressure_rating, size_range, temperature_range, standards, applications, features, image_url, datasheet_url, is_featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            p.slug, p.name, p.category, p.sub_category, p.short_description, p.full_description,
            p.pressure_rating, p.size_range, p.temperature_range, p.standards,
            JSON.stringify(p.applications), JSON.stringify(p.features), p.image_url, p.datasheet_url || null, p.is_featured ? 1 : 0
          ]
        );
      }
      for (const pj of fallbackProjects) {
        await conn.query(
          `INSERT INTO projects (title, client_sector, service_type, location, year, summary, deliverables, image_url, is_featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            pj.title, pj.client_sector, pj.service_type, pj.location, pj.year, pj.summary,
            JSON.stringify(pj.deliverables), pj.image_url, pj.is_featured ? 1 : 0
          ]
        );
      }
      for (const dl of fallbackDownloads) {
        await conn.query(
          `INSERT INTO downloads (title, category, description, file_name, file_url, file_size, version, download_count)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [dl.title, dl.category, dl.description, dl.file_name, dl.file_url, dl.file_size, dl.version, dl.download_count]
        );
      }
      for (const inq of fallbackInquiries) {
        await conn.query(
          `INSERT INTO inquiries (inquiry_code, company_name, contact_person, email, phone, industry, service_interest, product_reference, urgency, message, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            inq.inquiry_code, inq.company_name, inq.contact_person, inq.email, inq.phone,
            inq.industry, inq.service_interest, inq.product_reference, inq.urgency, inq.message, inq.status
          ]
        );
      }
      console.log(`✅ Auto-seeded MySQL database "${resolved.database}".`);
    } else {
      const texsteam = fallbackProducts.find((p) => p.slug === 'texsteam-chemical-injection-pump');
      if (texsteam) {
        await conn.query(
          `INSERT IGNORE INTO products (slug, name, category, sub_category, short_description, full_description, pressure_rating, size_range, temperature_range, standards, applications, features, image_url, datasheet_url, is_featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            texsteam.slug, texsteam.name, texsteam.category, texsteam.sub_category, texsteam.short_description, texsteam.full_description,
            texsteam.pressure_rating, texsteam.size_range, texsteam.temperature_range, texsteam.standards,
            JSON.stringify(texsteam.applications), JSON.stringify(texsteam.features), texsteam.image_url, texsteam.datasheet_url, 1
          ]
        );
      }
    }
  } catch (err) {
    console.warn(`⚠️ MySQL auto-init skipped (${err.message}). Using fallback until MySQL is connected.`);
  } finally {
    if (conn) conn.release();
  }
}
