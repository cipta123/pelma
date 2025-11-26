-- Migration: Rename table mahasiswa to pengunjung
-- Untuk database yang sudah ada, jalankan script ini

USE pelma_db;

-- Rename table
RENAME TABLE mahasiswa TO pengunjung;

-- Update comments jika perlu
ALTER TABLE pengunjung COMMENT = 'Tabel untuk menyimpan data pengunjung/mahasiswa';



