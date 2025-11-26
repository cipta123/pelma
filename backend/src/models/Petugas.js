import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

class Petugas {
  static async findByUsername(username) {
    const query = 'SELECT * FROM petugas WHERE username = ?';
    const [rows] = await pool.execute(query, [username]);
    return rows[0] || null;
  }

  static async findById(id) {
    const query = 'SELECT id_petugas, nama, username, role FROM petugas WHERE id_petugas = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0] || null;
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async create(data) {
    const { nama, username, password, role } = data;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = `
      INSERT INTO petugas (nama, username, password, role)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await pool.execute(query, [nama, username, hashedPassword, role]);
    return this.findById(result.insertId);
  }

  static async getAll() {
    const query = 'SELECT id_petugas, nama, username, role FROM petugas ORDER BY nama ASC';
    const [rows] = await pool.execute(query);
    return rows;
  }
}

export default Petugas;



