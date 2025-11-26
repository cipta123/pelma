import Pengunjung from '../models/Mahasiswa.js';

class PengunjungController {
  static async getByNim(req, res) {
    try {
      const { nim } = req.params;
      const pengunjung = await Pengunjung.findByNim(nim);

      if (!pengunjung) {
        return res.status(404).json({
          success: false,
          message: 'Data pengunjung tidak ditemukan'
        });
      }

      res.json({
        success: true,
        data: pengunjung
      });
    } catch (error) {
      console.error('Error get pengunjung:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data pengunjung',
        error: error.message
      });
    }
  }

  static async create(req, res) {
    try {
      const { nim, nama, program_studi, no_hp, email } = req.body;

      if (!nim || !nama) {
        return res.status(400).json({
          success: false,
          message: 'NIM dan nama wajib diisi'
        });
      }

      const pengunjung = await Pengunjung.create({
        nim,
        nama,
        program_studi,
        no_hp,
        email
      });

      res.status(201).json({
        success: true,
        message: 'Data pengunjung berhasil dibuat',
        data: pengunjung
      });
    } catch (error) {
      console.error('Error create pengunjung:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal membuat data pengunjung',
        error: error.message
      });
    }
  }
}

export default PengunjungController;

