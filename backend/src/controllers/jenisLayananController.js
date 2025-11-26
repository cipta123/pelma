import JenisLayanan from '../models/JenisLayanan.js';

class JenisLayananController {
  static async getAll(req, res) {
    try {
      const layanan = await JenisLayanan.getAll();
      res.json({
        success: true,
        data: layanan
      });
    } catch (error) {
      console.error('Error get jenis layanan:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data jenis layanan',
        error: error.message
      });
    }
  }
}

export default JenisLayananController;



