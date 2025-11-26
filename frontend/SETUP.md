# Setup Frontend

## 1. Install Dependencies

```bash
cd frontend
npm install
```

**Note**: Jika ada error dependency conflict, gunakan:
```bash
npm install --legacy-peer-deps
```

## 2. Konfigurasi Environment (Optional)

Buat file `.env` jika ingin mengubah API URL (sesuaikan dengan port backend Anda):
```
VITE_API_URL=http://localhost:9000/api
```

**Default**: Frontend akan menggunakan `http://localhost:9000/api` jika tidak ada `.env`

## 3. Run Development Server

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

## 4. Build for Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

