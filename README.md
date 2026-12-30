# PT. Panah Jaya Sejahtera — Website & RFQ System (React.js + Express + MySQL)

Website resmi & sistem Request For Quotation (RFQ) untuk **PT. Panah Jaya Sejahtera (PJS)** — *Integrated Pipeline Maintenance & Chemical Injection Solutions*.

## Struktur Project (Siap Dibuka di VS Code)
```
pt-panah-jaya-sejahtera/
├── .vscode/                  # Konfigurasi VS Code (extensions, settings, launch)
├── database/
│   ├── schema.sql            # Struktur tabel MySQL (products, projects, downloads, inquiries)
│   └── seed.sql              # Data awal produk, proyek, download center, dan contoh RFQ
├── server/                   # Backend REST API (Node.js + Express + mysql2)
│   ├── .env                  # Konfigurasi koneksi MySQL (default Laragon: root tanpa password)
│   └── src/
│       ├── config/db.js
│       ├── routes/           # /api/products, /api/projects, /api/downloads, /api/inquiries
│       └── scripts/initDb.js # Script otomatis membuat database & mengisi seed data
└── client/                   # Frontend React.js (Vite + React Router + Lucide Icons)
    ├── public/docs/          # Brosur Company Profile, Katalog Produk, & Refurbishment (Siap Print PDF)
    └── src/
        ├── components/       # Logo SVG, Navbar, Footer, ProductModal, WhatsAppButton
        └── pages/            # Home, About, Products, Services, Projects, Downloads, Contact, Admin
```

## Cara Menjalankan di VS Code

1. **Buka folder project di VS Code:**
   `C:\Users\User\.gemini\antigravity\scratch\pt-panah-jaya-sejahtera`
2. **Nyalakan MySQL Server** (misalnya klik **Start All** di **Laragon** atau XAMPP).
3. **Install dependencies** (jika belum terinstall):
   ```bash
   npm run install:all
   ```
4. **Inisialisasi Database MySQL secara otomatis:**
   ```bash
   npm run db:init
   ```
   *(Perintah ini otomatis membuat database `pjs_website`, tabel-tabel di `database/schema.sql`, dan mengisi data awal dari `database/seed.sql`. Anda juga bisa mengimport file `.sql` tersebut secara manual via phpMyAdmin/HeidiSQL jika mau.)*
5. **Jalankan Frontend (React) & Backend (Express API) secara bersamaan:**
   ```bash
   npm run dev
   ```
   - Website React: `http://localhost:5173`
   - Backend API: `http://localhost:5001/api/health`
   - Portal Admin RFQ & Katalog: `http://localhost:5173/admin`

## Konfigurasi MySQL (`server/.env`)
Jika MySQL Anda menggunakan password atau port khusus, edit file `server/.env`:
```env
PORT=5001
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=pjs_website
CORS_ORIGIN=http://localhost:5173
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM=sales@panahjaya.co.id
```

RFQ submissions are emailed to `sales@panahjaya.co.id` and saved in the inquiry database. Configure the SMTP values above as backend environment variables; `SMTP_FROM` is optional and defaults to `SMTP_USER`. Keep credentials in environment variables, never in source control.

On Railway, set the SMTP variables on the backend service alongside the MySQL service variables (`MYSQL_URL` or `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, and `MYSQLDATABASE`). Public-key retrieval for MySQL authentication is enabled only for Railway's private `.railway.internal` hosts, whose service traffic is encrypted by Railway; public database hosts should use TLS or a trusted server public key.
