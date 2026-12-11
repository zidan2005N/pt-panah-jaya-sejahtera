import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');
  const seedPath = path.resolve(__dirname, '../../../database/seed.sql');

  const schemaSql = await fs.readFile(schemaPath, 'utf8');
  const seedSql = await fs.readFile(seedPath, 'utf8');

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  try {
    console.log('Applying MySQL schema...');
    await connection.query(schemaSql);
    console.log('Seeding MySQL data...');
    await connection.query(seedSql);
    console.log('✅ Database "pjs_website" initialized and seeded successfully.');
  } finally {
    await connection.end();
  }
}

initDatabase().catch((err) => {
  console.error('❌ Failed to initialize MySQL database:', err.message);
  console.error('Make sure MySQL server (e.g., Laragon / XAMPP) is running and server/.env credentials are correct.');
  process.exit(1);
});
