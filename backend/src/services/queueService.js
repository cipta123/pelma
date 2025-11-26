import Antrian from '../models/Antrian.js';
import JenisLayanan from '../models/JenisLayanan.js';

class QueueService {
  static async generateNomorAntrian(tanggal) {
    // Format: A001, A002, dst per hari
    const antrianHariIni = await Antrian.findByTanggal(tanggal);
    
    if (antrianHariIni.length === 0) {
      return 'A001';
    }

    // Ambil nomor terakhir
    const nomorTerakhir = antrianHariIni
      .map(a => a.nomor_antrian)
      .filter(n => n.startsWith('A'))
      .map(n => parseInt(n.substring(1)))
      .sort((a, b) => b - a)[0] || 0;

    const nomorBaru = nomorTerakhir + 1;
    return `A${String(nomorBaru).padStart(3, '0')}`;
  }

  static async calculateEstimasiWaktu(jenisLayanan, tanggal) {
    // Ambil estimasi default dari jenis layanan
    const layanan = await JenisLayanan.findByNama(jenisLayanan);
    let estimasiDefault = layanan ? layanan.estimasi_waktu : 15;

    // Hitung jumlah antrian yang sedang menunggu
    const antrianMenunggu = await Antrian.findMenunggu(tanggal);
    const antrianDiproses = await Antrian.findDiproses(tanggal);

    // Estimasi = (jumlah menunggu + jumlah diproses) * estimasi per antrian
    const totalAntrian = antrianMenunggu.length + antrianDiproses.length;
    const estimasi = totalAntrian * estimasiDefault;

    return estimasi;
  }

  static async getQueueStats(tanggal) {
    const stats = await Antrian.getCurrentQueue(tanggal);
    const antrianMenunggu = await Antrian.findMenunggu(tanggal);
    const antrianDiproses = await Antrian.findDiproses(tanggal);

    return {
      ...stats,
      nextQueue: antrianMenunggu[0] || null,
      currentQueue: antrianDiproses[0] || null
    };
  }
}

export default QueueService;



