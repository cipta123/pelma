import pool from '../config/database.js';

class Pengunjung {
  static async findByNim(nim) {
    const query = 'SELECT * FROM pengunjung WHERE nim = ?';
    const [rows] = await pool.execute(query, [nim]);
    return rows[0] || null;
  }

  static async create(data) {
    const { nim, nama, program_studi, no_hp, email } = data;
    const query = `
      INSERT INTO pengunjung (nim, nama, program_studi, no_hp, email)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        nama = VALUES(nama),
        program_studi = VALUES(program_studi),
        no_hp = VALUES(no_hp),
        email = VALUES(email),
        updated_at = NOW()
    `;
    await pool.execute(query, [nim, nama, program_studi, no_hp, email]);
    return this.findByNim(nim);
  }

  static async update(nim, data) {
    const { nama, program_studi, no_hp, email } = data;
    const query = `
      UPDATE pengunjung 
      SET nama = ?, program_studi = ?, no_hp = ?, email = ?, updated_at = NOW()
      WHERE nim = ?
    `;
    await pool.execute(query, [nama, program_studi, no_hp, email, nim]);
    return this.findByNim(nim);
  }

  static async getAll() {
    const query = 'SELECT * FROM pengunjung ORDER BY nama ASC';
    const [rows] = await pool.execute(query);
    return rows;
  }
}

export default Pengunjung;

