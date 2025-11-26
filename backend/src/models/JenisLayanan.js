import pool from '../config/database.js';

class JenisLayanan {
  static async getAll() {
    const query = 'SELECT * FROM jenis_layanan WHERE aktif = TRUE ORDER BY nama_layanan ASC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM jenis_layanan WHERE id = ? AND aktif = TRUE';
    const [rows] = await pool.execute(query, [id]);
    return rows[0] || null;
  }

  static async findByNama(nama) {
    const query = 'SELECT * FROM jenis_layanan WHERE nama_layanan = ? AND aktif = TRUE';
    const [rows] = await pool.execute(query, [nama]);
    return rows[0] || null;
  }

  static async create(data) {
    const { nama_layanan, estimasi_waktu } = data;
    const query = `
      INSERT INTO jenis_layanan (nama_layanan, estimasi_waktu)
      VALUES (?, ?)
    `;
    const [result] = await pool.execute(query, [nama_layanan, estimasi_waktu]);
    return this.findById(result.insertId);
  }

  static async update(id, data) {
    const { nama_layanan, estimasi_waktu, aktif } = data;
    const query = `
      UPDATE jenis_layanan 
      SET nama_layanan = ?, estimasi_waktu = ?, aktif = ?, updated_at = NOW()
      WHERE id = ?
    `;
    await pool.execute(query, [nama_layanan, estimasi_waktu, aktif, id]);
    return this.findById(id);
  }
}

export default JenisLayanan;



