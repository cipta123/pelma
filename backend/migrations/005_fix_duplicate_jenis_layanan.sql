-- Migration: Fix duplicate jenis_layanan and add UNIQUE constraint
-- Untuk database yang sudah ada, jalankan script ini untuk menghapus duplikat

USE pelma_db;

-- Hapus duplikat jenis layanan, simpan hanya yang pertama (terlama)
DELETE t1 FROM jenis_layanan t1
INNER JOIN jenis_layanan t2 
WHERE t1.id > t2.id 
AND t1.nama_layanan = t2.nama_layanan;

-- Tambahkan UNIQUE constraint jika belum ada
-- Note: Jika constraint sudah ada, query ini akan error, tapi tidak masalah
ALTER TABLE jenis_layanan 
ADD UNIQUE KEY unique_nama_layanan (nama_layanan);



