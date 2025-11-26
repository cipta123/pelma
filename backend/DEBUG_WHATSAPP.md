# Debug WhatsApp Notifikasi

## Masalah: Antrian berhasil dibuat tapi WhatsApp tidak terkirim

## ⚠️ PENTING: Endpoint `/api/webhook/waha` yang "berhasil" adalah SALAH!

Jika di log Anda melihat "✅ Berhasil mengirim via /api/webhook/waha", itu **BUKAN** berarti pesan terkirim! 

Endpoint `/api/webhook/waha` adalah endpoint **BACKEND KITA SENDIRI** untuk menerima webhook dari WAHA, bukan endpoint WAHA untuk mengirim pesan. Jadi request berhasil dikirim ke backend kita sendiri, bukan ke WAHA API.

**Solusi:** Restart backend server agar kode baru aktif yang sudah menghapus endpoint yang salah.

### Langkah Debugging:

1. **Restart Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Pastikan server berjalan dan tidak ada error.

2. **Cek Log Backend**
   Setelah membuat antrian baru, perhatikan log di console backend. Anda akan melihat:
   - 📱 Mengirim WhatsApp ke: [nomor]
   - 📝 Pesan: [isi pesan]
   - 🔄 Mencoba endpoint: [nama endpoint]
   - ✅ Berhasil atau ❌ Gagal dengan detail error

3. **Test Manual dengan Endpoint Test**
   Gunakan endpoint test untuk mengirim WhatsApp secara manual:
   
   ```bash
   # Test dengan curl atau Postman
   POST http://localhost:9000/api/test-waha-send
   Content-Type: application/json
   
   {
     "phone": "081234567890",
     "message": "Test pesan dari aplikasi"
   }
   ```
   
   Atau gunakan browser console:
   ```javascript
   fetch('http://localhost:9000/api/test-waha-send', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       phone: '081234567890',
       message: 'Test pesan'
     })
   }).then(r => r.json()).then(console.log)
   ```

4. **Cek Format Nomor HP**
   - Pastikan nomor HP diisi saat daftar antrian
   - Format yang diterima: `081234567890` atau `81234567890`
   - Sistem akan otomatis convert ke format internasional: `6281234567890`

5. **Cek WAHA API Configuration**
   Pastikan di file `.env` backend:
   ```
   WAHA_API_URL=http://host.docker.internal:4000
   WAHA_HEADER_KEY=X-Header-1
   WAHA_HEADER_VALUE=utserangkitasemua
   ```

6. **Cek WAHA API Status**
   Test koneksi WAHA:
   ```bash
   GET http://localhost:9000/api/test-waha
   ```

7. **Cek Endpoint WAHA yang Benar**
   Sistem akan mencoba beberapa endpoint secara berurutan:
   - `/api/sendText` (standar WAHA)
   - `/api/sendMessage` (alternatif)
   - `/api/v1/sendText` (versi dengan v1)
   - `/api/webhook/waha` (webhook)

   Lihat log untuk melihat endpoint mana yang berhasil atau semua gagal.

8. **Cek Error Response**
   Jika semua endpoint gagal, cek log untuk:
   - Status code (404, 500, dll)
   - Error message
   - Response data dari WAHA

### Troubleshooting Umum:

**Error: "Cannot connect to WAHA API"**
- Pastikan WAHA API berjalan di `http://host.docker.internal:4000`
- Cek apakah WAHA API bisa diakses dari browser: `http://host.docker.internal:4000/api/health`

**Error: "404 Not Found"**
- Endpoint WAHA mungkin berbeda, cek dokumentasi WAHA Anda
- Atau WAHA menggunakan format endpoint yang berbeda

**Error: "401 Unauthorized" atau "403 Forbidden"**
- Cek header `X-Header-1: utserangkitasemua` sudah benar
- Atau WAHA memerlukan autentikasi berbeda

**Pesan tidak terkirim tapi tidak ada error**
- Cek apakah nomor HP valid dan terdaftar di WhatsApp
- Cek apakah WAHA sudah terhubung dengan WhatsApp (scan QR code)
- Cek log WAHA API untuk melihat apakah request diterima

### Format Request yang Dicoba:

1. **Endpoint: /api/sendText**
   ```json
   {
     "phone": "6281234567890",
     "message": "Pesan Anda"
   }
   ```

2. **Endpoint: /api/sendMessage**
   ```json
   {
     "phone": "6281234567890",
     "text": "Pesan Anda"
   }
   ```

3. **Endpoint: /api/v1/sendText**
   ```json
   {
     "phone": "6281234567890",
     "message": "Pesan Anda"
   }
   ```

4. **Endpoint: /api/webhook/waha**
   ```json
   {
     "phone": "6281234567890",
     "message": "Pesan Anda"
   }
   ```

### Next Steps:

Jika setelah mengikuti langkah di atas masih tidak berhasil:
1. Bagikan log error dari console backend
2. Bagikan response dari endpoint `/api/test-waha-send`
3. Cek dokumentasi WAHA API Anda untuk format endpoint yang benar

