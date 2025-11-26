-- Migration: Tambah status Eskalasi dan field note_eskalasi
-- Menambahkan status 'Eskalasi' ke ENUM status
-- Menambahkan field note_eskalasi untuk menyimpan note dari petugas

USE pelma_db;

-- Ubah ENUM status untuk menambahkan 'Eskalasi'
ALTER TABLE antrian 
MODIFY COLUMN status ENUM('Menunggu', 'Diproses', 'Eskalasi', 'Selesai', 'Batal') DEFAULT 'Menunggu';

-- Tambah field note_eskalasi
ALTER TABLE antrian 
ADD COLUMN note_eskalasi TEXT NULL COMMENT 'Note atau komentar mengenai kasus yang di eskalasi' AFTER penyelesaian;

