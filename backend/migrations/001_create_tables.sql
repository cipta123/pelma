-- Database: pelma_db
-- Buat database jika belum ada
CREATE DATABASE IF NOT EXISTS pelma_db;
USE pelma_db;

-- Tabel: pengunjung (untuk menyimpan data pengunjung/mahasiswa)
CREATE TABLE IF NOT EXISTS pengunjung (
    nim VARCHAR(20) PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    program_studi VARCHAR(100),
    no_hp VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel: jenis_layanan
CREATE TABLE IF NOT EXISTS jenis_layanan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_layanan VARCHAR(100) NOT NULL UNIQUE,
    estimasi_waktu INT DEFAULT 15 COMMENT 'Estimasi waktu dalam menit',
    aktif BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel: petugas
CREATE TABLE IF NOT EXISTS petugas (
    id_petugas INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'petugas') DEFAULT 'petugas',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel: antrian
CREATE TABLE IF NOT EXISTS antrian (
    id_antrian INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    nomor_antrian VARCHAR(20) NOT NULL,
    nim VARCHAR(20) NULL COMMENT 'Optional, bisa NULL jika bukan mahasiswa',
    nama_mahasiswa VARCHAR(100) NOT NULL COMMENT 'Nama pengunjung (wajib)',
    program_studi VARCHAR(100) NULL,
    jenis_layanan VARCHAR(100) NOT NULL,
    detail_layanan TEXT NULL COMMENT 'Detail atau keterangan tambahan tentang layanan',
    status_perwakilan BOOLEAN DEFAULT FALSE,
    nama_perwakili VARCHAR(100) NULL,
    status ENUM('Menunggu', 'Diproses', 'Selesai', 'Batal') DEFAULT 'Menunggu',
    proses_layanan TEXT NULL,
    penyelesaian TEXT NULL,
    tanggal_selesai DATETIME NULL,
    paraf_mahasiswa TEXT NULL COMMENT 'Base64 signature',
    paraf_petugas TEXT NULL COMMENT 'Base64 signature',
    id_petugas INT NULL,
    estimasi_waktu INT DEFAULT 15 COMMENT 'Estimasi waktu dalam menit',
    notifikasi_terkirim BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal),
    INDEX idx_status (status),
    INDEX idx_nomor_antrian (nomor_antrian),
    INDEX idx_nim (nim),
    FOREIGN KEY (id_petugas) REFERENCES petugas(id_petugas) ON DELETE SET NULL
);

-- Insert data default jenis layanan (hanya jika belum ada)
INSERT IGNORE INTO jenis_layanan (nama_layanan, estimasi_waktu) VALUES
('Akademik', 15),
('Administrasi', 10),
('Konsultasi', 20),
('Lainnya', 15);

-- Insert default admin petugas (password: admin123)
-- Password hash untuk 'admin123' menggunakan bcrypt (10 rounds)
-- Hash generated: $2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y
INSERT INTO petugas (nama, username, password, role) VALUES
('Administrator', 'admin', '$2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y', 'admin'),
('Petugas 1', 'petugas1', '$2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y', 'petugas')
ON DUPLICATE KEY UPDATE username = username;
