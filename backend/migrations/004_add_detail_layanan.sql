-- Migration: Add detail_layanan column to antrian table
-- Untuk database yang sudah ada, jalankan script ini

USE pelma_db;

-- Tambahkan kolom detail_layanan jika belum ada
-- Note: MySQL tidak support IF NOT EXISTS untuk ADD COLUMN
-- Jika kolom sudah ada, query ini akan error, tapi tidak masalah
ALTER TABLE antrian 
ADD COLUMN detail_layanan TEXT NULL COMMENT 'Detail atau keterangan tambahan tentang layanan' 
AFTER jenis_layanan;
