import pool from '../config/database.js';

class Antrian {
  static async create(data) {
    const {
      tanggal,
      nomor_antrian,
      nim,
      nama_mahasiswa,
      program_studi,
      jenis_layanan,
      detail_layanan,
      status_perwakilan,
      nama_perwakili,
      estimasi_waktu
    } = data;

    const query = `
      INSERT INTO antrian 
      (tanggal, nomor_antrian, nim, nama_mahasiswa, program_studi, jenis_layanan, 
       detail_layanan, status_perwakilan, nama_perwakili, estimasi_waktu, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Menunggu')
    `;

    const [result] = await pool.execute(query, [
      tanggal,
      nomor_antrian,
      nim || null, // Allow NULL for non-student visitors
      nama_mahasiswa,
      program_studi || null,
      jenis_layanan,
      detail_layanan || null,
      status_perwakilan || false,
      nama_perwakili || null,
      estimasi_waktu
    ]);

    return this.findById(result.insertId);
  }

  static async findById(id) {
    const query = 'SELECT * FROM antrian WHERE id_antrian = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0] || null;
  }

  static async findByNomorAntrian(nomorAntrian, tanggal) {
    const query = 'SELECT * FROM antrian WHERE nomor_antrian = ? AND tanggal = ?';
    const [rows] = await pool.execute(query, [nomorAntrian, tanggal]);
    return rows[0] || null;
  }

  static async findByTanggal(tanggal) {
    const query = `
      SELECT * FROM antrian 
      WHERE tanggal = ? 
      ORDER BY 
        CASE status
          WHEN 'Diproses' THEN 1
          WHEN 'Menunggu' THEN 2
          WHEN 'Selesai' THEN 3
          WHEN 'Batal' THEN 4
        END,
        nomor_antrian ASC
    `;
    const [rows] = await pool.execute(query, [tanggal]);
    return rows;
  }

  static async findMenunggu(tanggal) {
    const query = `
      SELECT * FROM antrian 
      WHERE tanggal = ? AND status = 'Menunggu'
      ORDER BY nomor_antrian ASC
    `;
    const [rows] = await pool.execute(query, [tanggal]);
    return rows;
  }

  static async findDiproses(tanggal) {
    const query = `
      SELECT * FROM antrian 
      WHERE tanggal = ? AND status = 'Diproses'
      ORDER BY nomor_antrian ASC
    `;
    const [rows] = await pool.execute(query, [tanggal]);
    return rows;
  }

  static async updateStatus(id, status, idPetugas = null) {
    const query = `
      UPDATE antrian 
      SET status = ?, id_petugas = COALESCE(?, id_petugas), updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [status, idPetugas, id]);
    return this.findById(id);
  }

  static async updateProses(id, prosesLayanan, idPetugas) {
    const query = `
      UPDATE antrian 
      SET proses_layanan = ?, id_petugas = ?, updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [prosesLayanan, idPetugas, id]);
    return this.findById(id);
  }

  static async selesai(id, penyelesaian, parafPetugas, idPetugas) {
    const query = `
      UPDATE antrian 
      SET status = 'Selesai', 
          penyelesaian = ?,
          paraf_petugas = ?,
          tanggal_selesai = NOW(),
          id_petugas = ?,
          updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [penyelesaian, parafPetugas, idPetugas, id]);
    return this.findById(id);
  }

  static async updateParafMahasiswa(id, parafMahasiswa) {
    const query = `
      UPDATE antrian 
      SET paraf_mahasiswa = ?, updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [parafMahasiswa, id]);
    return this.findById(id);
  }

  static async setEskalasi(id, idPetugas) {
    const query = `
      UPDATE antrian 
      SET status = 'Eskalasi', 
          id_petugas = ?,
          updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [idPetugas, id]);
    return this.findById(id);
  }

  static async updateNoteEskalasi(id, noteEskalasi, idPetugas) {
    const query = `
      UPDATE antrian 
      SET note_eskalasi = ?,
          id_petugas = ?,
          updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [noteEskalasi, idPetugas, id]);
    return this.findById(id);
  }

  static async updateNotifikasi(id, terkirim) {
    const query = `
      UPDATE antrian 
      SET notifikasi_terkirim = ?, updated_at = NOW()
      WHERE id_antrian = ?
    `;
    await pool.execute(query, [terkirim, id]);
    return this.findById(id);
  }

  static async getCurrentQueue(tanggal) {
    const query = `
      SELECT 
        (SELECT COUNT(*) FROM antrian WHERE tanggal = ? AND status = 'Menunggu') as menunggu,
        (SELECT COUNT(*) FROM antrian WHERE tanggal = ? AND status = 'Diproses') as diproses,
        (SELECT COUNT(*) FROM antrian WHERE tanggal = ? AND status = 'Selesai') as selesai
    `;
    const [rows] = await pool.execute(query, [tanggal, tanggal, tanggal]);
    return rows[0];
  }

  static async getMonitorData(tanggal) {
    const query = `
      SELECT 
        id_antrian,
        nomor_antrian,
        nama_mahasiswa,
        jenis_layanan,
        status
      FROM antrian
      WHERE tanggal = ? AND status IN ('Menunggu', 'Diproses')
      ORDER BY 
        CASE status
          WHEN 'Diproses' THEN 1
          WHEN 'Menunggu' THEN 2
        END,
        nomor_antrian ASC
      LIMIT 10
    `;
    const [rows] = await pool.execute(query, [tanggal]);
    return rows;
  }

  static async search(query, tanggal) {
    const searchQuery = `
      SELECT * FROM antrian
      WHERE tanggal = ? 
        AND (
          (nim IS NOT NULL AND nim LIKE ?) 
          OR nama_mahasiswa LIKE ? 
          OR nomor_antrian LIKE ?
        )
      ORDER BY nomor_antrian ASC
    `;
    const searchTerm = `%${query}%`;
    const [rows] = await pool.execute(searchQuery, [tanggal, searchTerm, searchTerm, searchTerm]);
    return rows;
  }

  static async getQueuePosition(id) {
    const antrian = await this.findById(id);
    if (!antrian) return null;

    const query = `
      SELECT COUNT(*) as position
      FROM antrian
      WHERE tanggal = ? 
        AND status = 'Menunggu'
        AND nomor_antrian < ?
    `;
    const [rows] = await pool.execute(query, [antrian.tanggal, antrian.nomor_antrian]);
    return {
      position: rows[0].position + 1,
      total: await this.countMenunggu(antrian.tanggal)
    };
  }

  static async countMenunggu(tanggal) {
    const query = 'SELECT COUNT(*) as total FROM antrian WHERE tanggal = ? AND status = "Menunggu"';
    const [rows] = await pool.execute(query, [tanggal]);
    return rows[0].total;
  }
}

export default Antrian;

