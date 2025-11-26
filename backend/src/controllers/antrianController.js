import Antrian from '../models/Antrian.js';
import Pengunjung from '../models/Mahasiswa.js'; // File masih Mahasiswa.js tapi class sudah Pengunjung
import QueueService from '../services/queueService.js';
import WAHAService from '../services/wahaService.js';
import { getCurrentDateWIB } from '../utils/dateHelper.js';

class AntrianController {
  static async daftar(req, res) {
    try {
      const {
        nim,
        nama_mahasiswa,
        jenis_layanan,
        detail_layanan,
        status_perwakilan,
        nama_perwakili
      } = req.body;

      // Validasi - NIM sekarang optional, hanya nama dan jenis layanan yang wajib
      if (!nama_mahasiswa || !jenis_layanan) {
        return res.status(400).json({
          success: false,
          message: 'Nama dan jenis layanan wajib diisi'
        });
      }

      // Jika ada NIM, cek atau buat data pengunjung untuk auto-fill
      if (nim) {
        let pengunjung = await Pengunjung.findByNim(nim);
        if (!pengunjung) {
          // Buat data pengunjung baru jika belum ada
          pengunjung = await Pengunjung.create({
            nim,
            nama: nama_mahasiswa,
            program_studi: null,
            no_hp: req.body.no_hp || null,
            email: null
          });
        }
      }

      // Generate nomor antrian menggunakan tanggal WIB
      const tanggal = getCurrentDateWIB();
      const nomorAntrian = await QueueService.generateNomorAntrian(tanggal);
      const estimasiWaktu = await QueueService.calculateEstimasiWaktu(jenis_layanan, tanggal);

      // Buat antrian (NIM bisa NULL untuk non-student)
      const antrian = await Antrian.create({
        tanggal,
        nomor_antrian: nomorAntrian,
        nim: nim || null, // Allow NULL
        nama_mahasiswa: nama_mahasiswa,
        program_studi: null,
        jenis_layanan,
        detail_layanan: detail_layanan || null,
        status_perwakilan: status_perwakilan || false,
        nama_perwakili: nama_perwakili || null,
        estimasi_waktu: estimasiWaktu
      });

      // Kirim notifikasi WhatsApp untuk semua pengunjung yang punya no_hp (mahasiswa atau bukan)
      if (req.body.no_hp) {
        console.log('📱 Menjadwalkan pengiriman notifikasi WhatsApp untuk antrian:', antrian.id_antrian);
        setTimeout(async () => {
          try {
            const result = await WAHAService.sendQueueNotification(antrian.id_antrian, req.body.no_hp);
            if (result.success) {
              console.log('✅ Notifikasi WhatsApp berhasil dikirim untuk antrian:', antrian.id_antrian);
            } else {
              console.error('❌ Gagal mengirim notifikasi WhatsApp:', result.error);
            }
          } catch (error) {
            console.error('❌ Error saat mengirim notifikasi WhatsApp:', error);
          }
        }, 1000);
      } else {
        console.log('⚠️ No HP tidak diisi, skip notifikasi WhatsApp');
      }

      res.status(201).json({
        success: true,
        message: 'Antrian berhasil didaftarkan',
        data: antrian
      });
    } catch (error) {
      console.error('Error daftar antrian:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mendaftarkan antrian',
        error: error.message
      });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const antrian = await Antrian.findById(id);

      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      // Get queue position if still waiting
      let queuePosition = null;
      if (antrian.status === 'Menunggu') {
        queuePosition = await Antrian.getQueuePosition(id);
      }

      res.json({
        success: true,
        data: {
          ...antrian,
          queuePosition
        }
      });
    } catch (error) {
      console.error('Error get antrian:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data antrian',
        error: error.message
      });
    }
  }

  static async getCurrent(req, res) {
    try {
      const tanggal = getCurrentDateWIB();
      const stats = await QueueService.getQueueStats(tanggal);

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error get current queue:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data antrian',
        error: error.message
      });
    }
  }

  static async getHariIni(req, res) {
    try {
      const tanggal = req.query.tanggal || getCurrentDateWIB();
      const antrian = await Antrian.findByTanggal(tanggal);

      res.json({
        success: true,
        data: antrian
      });
    } catch (error) {
      console.error('Error get antrian hari ini:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data antrian',
        error: error.message
      });
    }
  }

  static async panggil(req, res) {
    try {
      const { id } = req.params;
      const { id_petugas } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      if (antrian.status !== 'Menunggu') {
        return res.status(400).json({
          success: false,
          message: 'Antrian tidak dalam status Menunggu'
        });
      }

      const updated = await Antrian.updateStatus(id, 'Diproses', id_petugas);

      res.json({
        success: true,
        message: 'Antrian berhasil dipanggil',
        data: updated
      });
    } catch (error) {
      console.error('Error panggil antrian:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal memanggil antrian',
        error: error.message
      });
    }
  }

  static async proses(req, res) {
    try {
      const { id } = req.params;
      const { proses_layanan, id_petugas } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      const updated = await Antrian.updateProses(id, proses_layanan, id_petugas);

      res.json({
        success: true,
        message: 'Proses layanan berhasil diupdate',
        data: updated
      });
    } catch (error) {
      console.error('Error update proses:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengupdate proses layanan',
        error: error.message
      });
    }
  }

  static async selesai(req, res) {
    try {
      const { id } = req.params;
      const { penyelesaian, paraf_petugas, id_petugas } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      const updated = await Antrian.selesai(
        id,
        penyelesaian,
        paraf_petugas,
        id_petugas
      );

      res.json({
        success: true,
        message: 'Antrian berhasil diselesaikan',
        data: updated
      });
    } catch (error) {
      console.error('Error selesai antrian:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal menyelesaikan antrian',
        error: error.message
      });
    }
  }

  static async paraf(req, res) {
    try {
      const { id } = req.params;
      const { paraf_mahasiswa } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      const updated = await Antrian.updateParafMahasiswa(id, paraf_mahasiswa);

      res.json({
        success: true,
        message: 'Paraf mahasiswa berhasil disimpan',
        data: updated
      });
    } catch (error) {
      console.error('Error simpan paraf:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal menyimpan paraf',
        error: error.message
      });
    }
  }

  static async eskalasi(req, res) {
    try {
      const { id } = req.params;
      const { id_petugas } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      const updated = await Antrian.setEskalasi(id, id_petugas);

      res.json({
        success: true,
        message: 'Status antrian berhasil diubah menjadi Eskalasi',
        data: updated
      });
    } catch (error) {
      console.error('Error set eskalasi:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengubah status menjadi Eskalasi',
        error: error.message
      });
    }
  }

  static async updateNoteEskalasi(req, res) {
    try {
      const { id } = req.params;
      const { note_eskalasi, id_petugas } = req.body;

      const antrian = await Antrian.findById(id);
      if (!antrian) {
        return res.status(404).json({
          success: false,
          message: 'Antrian tidak ditemukan'
        });
      }

      if (antrian.status !== 'Eskalasi') {
        return res.status(400).json({
          success: false,
          message: 'Hanya antrian dengan status Eskalasi yang bisa ditambahkan note'
        });
      }

      const updated = await Antrian.updateNoteEskalasi(id, note_eskalasi, id_petugas);

      res.json({
        success: true,
        message: 'Note eskalasi berhasil disimpan',
        data: updated
      });
    } catch (error) {
      console.error('Error update note eskalasi:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal menyimpan note eskalasi',
        error: error.message
      });
    }
  }

  static async getMonitor(req, res) {
    try {
      const tanggal = req.query.tanggal || getCurrentDateWIB();
      const data = await Antrian.getMonitorData(tanggal);
      const stats = await Antrian.getCurrentQueue(tanggal);

      res.json({
        success: true,
        data: {
          antrian: data,
          stats
        }
      });
    } catch (error) {
      console.error('Error get monitor data:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data monitor',
        error: error.message
      });
    }
  }

  static async search(req, res) {
    try {
      const { q } = req.query;
      const tanggal = req.query.tanggal || getCurrentDateWIB();

      if (!q) {
        return res.status(400).json({
          success: false,
          message: 'Query parameter q diperlukan'
        });
      }

      const results = await Antrian.search(q, tanggal);

      res.json({
        success: true,
        data: results
      });
    } catch (error) {
      console.error('Error search antrian:', error);
      res.status(500).json({
        success: false,
        message: 'Gagal mencari antrian',
        error: error.message
      });
    }
  }
}

export default AntrianController;

