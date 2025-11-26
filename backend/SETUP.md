# Setup Backend

## 1. Install Dependencies

```bash
cd backend
npm install
```

## 2. Setup Database

1. Buat database MySQL:
```sql
CREATE DATABASE pelma_db;
```

2. Jalankan migration:
```bash
mysql -u root -p pelma_db < migrations/001_create_tables.sql
```

Atau import file SQL melalui phpMyAdmin atau MySQL client lainnya.

## 3. Konfigurasi Environment

1. Buat file `.env` di folder `backend` dengan isi berikut:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=pelma_db
DB_PORT=3306

# Server Configuration
PORT=9000
NODE_ENV=development

# JWT Secret
JWT_SECRET=your-secret-key-change-this-in-production

# WAHA API Configuration
WAHA_API_URL=http://localhost:3001
WAHA_API_KEY=your-waha-api-key
```

**Atau** copy dari file `env.example.txt`:
```bash
# Windows (PowerShell)
Copy-Item env.example.txt .env

# Windows (CMD)
copy env.example.txt .env

# Linux/Mac
cp env.example.txt .env
```

2. Edit file `.env` dengan konfigurasi Anda:
- Database credentials (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT)
- JWT_SECRET (gunakan string random yang kuat, minimal 32 karakter)
- WAHA_API_URL dan WAHA_API_KEY (sesuai dengan konfigurasi WAHA API Anda)

## 4. Setup Default Admin

Default admin yang dibuat di migration:
- Username: `admin`
- Password: `admin123` (HARUS diubah setelah setup!)

**Jika login tidak berhasil**, kemungkinan password hash di database tidak valid. Jalankan migration fix:
```bash
mysql -u root -p pelma_db < migrations/003_fix_admin_password.sql
```

Untuk mengubah password, gunakan script:
```bash
node src/utils/generatePasswordHash.js password-baru-anda
```

Kemudian update di database:
```sql
UPDATE petugas 
SET password = 'hash-yang-dihasilkan' 
WHERE username = 'admin';
```

## 5. WAHA API Configuration

Konfigurasi WAHA di file `.env`:
```env
WAHA_API_URL=http://host.docker.internal:4000
WAHA_WEBHOOK_URL=http://host.docker.internal:4000/api/webhook/waha
WAHA_HEADER_KEY=X-Header-1
WAHA_HEADER_VALUE=utserangkitasemua
```

**Catatan:**
- Pastikan WAHA API sudah berjalan di `http://host.docker.internal:4000`
- Webhook endpoint: `/api/webhook/waha`
- Header authentication: `X-Header-1: utserangkitasemua`
- Jika konfigurasi berbeda, edit file `.env` sesuai setup WAHA Anda

## 6. Run Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:9000` (atau sesuai PORT di .env)
