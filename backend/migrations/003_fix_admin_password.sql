-- Migration: Fix admin password hash
-- Untuk database yang sudah ada, jalankan script ini untuk memperbaiki password admin

USE pelma_db;

-- Update password admin dengan hash yang benar untuk 'admin123'
-- Hash: $2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y
UPDATE petugas 
SET password = '$2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y'
WHERE username = 'admin';

-- Update password petugas1 juga
UPDATE petugas 
SET password = '$2a$10$DRkh4qIYE9jSw1tlwn6XlOjmOsQ7cfWFyzrbNu7CYJd3ZJC2L6Q1y'
WHERE username = 'petugas1';



