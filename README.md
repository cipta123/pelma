# Sistem Antrian & Layanan Mahasiswa

Aplikasi sistem antrian digital untuk layanan mahasiswa dengan fitur QR code, notifikasi WhatsApp, dan paraf digital.

## Teknologi Stack

- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Frontend**: React + Tailwind CSS (Mobile First)
- **WhatsApp**: WAHA API
- **QR Code**: Library untuk generate/scan QR code

## Instalasi

### Backend

1. Install dependencies:
```bash
cd backend
npm install
```

2. Setup database:
   - Buat database MySQL: `CREATE DATABASE pelma_db;`
   - Import migration: `mysql -u root -p pelma_db < migrations/001_create_tables.sql`

3. Konfigurasi environment:
   - Buat file `.env` di folder `backend` (lihat contoh di `backend/env.example.txt`)
   - Atau copy: `copy env.example.txt .env` (Windows) / `cp env.example.txt .env` (Linux/Mac)
   - Edit `.env` dengan konfigurasi database dan WAHA API Anda

4. Jalankan server:
```bash
npm run dev
```

Lihat `backend/SETUP.md` untuk detail lebih lengkap.

### Frontend

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

Lihat `frontend/SETUP.md` untuk detail lebih lengkap.

## Setup Database

1. Buat database MySQL: `CREATE DATABASE pelma_db;`
2. Import migration: `mysql -u root -p pelma_db < backend/migrations/001_create_tables.sql`

Atau import melalui phpMyAdmin atau MySQL client lainnya.

## Default Login

- **Username**: `admin`
- **Password**: `admin123`

**PENTING**: 
- Ubah password default setelah setup pertama kali!
- Jika login tidak berhasil, jalankan migration fix: `mysql -u root -p pelma_db < backend/migrations/003_fix_admin_password.sql`

## Fitur

- ✅ Pendaftaran antrian via QR code atau form digital
- ✅ Auto-generate nomor antrian (format: A001, A002, dst)
- ✅ Auto-fill data pengunjung dari database (jika ada NIM)
- ✅ Estimasi waktu tunggu otomatis
- ✅ Notifikasi WhatsApp via WAHA API
- ✅ Dashboard petugas real-time dengan polling
- ✅ Paraf digital untuk konfirmasi pengunjung & petugas
- ✅ Display monitor antrian (public view)
- ✅ Search antrian by NIM/nama
- ✅ Status tracking (Menunggu → Diproses → Selesai)
- ✅ Support untuk mahasiswa dan non-mahasiswa (NIM optional)

## Dokumentasi

- `backend/SETUP.md` - Setup detail untuk backend
- `frontend/SETUP.md` - Setup detail untuk frontend
