import wahaClient, { WAHA_HEADER_KEY, WAHA_HEADER_VALUE } from '../config/waha.js';
import Antrian from '../models/Antrian.js';

class WAHAService {
  static async testConnection() {
    try {
      // Test dengan endpoint health check atau status
      // Coba beberapa endpoint yang umum
      const endpoints = ['/api/health', '/api/status', '/api/sessions', '/'];
      
      for (const endpoint of endpoints) {
        try {
          const response = await wahaClient.get(endpoint, {
            headers: {
              [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
            },
            timeout: 5000
          });
          return { 
            connected: true, 
            endpoint: endpoint,
            status: response.status,
            data: response.data 
          };
        } catch (error) {
          // Continue to next endpoint
          continue;
        }
      }
      
      // Jika semua endpoint gagal, return error
      return { 
        connected: false, 
        error: `Tidak dapat terhubung ke WAHA API. Pastikan WAHA sudah running di ${process.env.WAHA_API_URL || 'http://host.docker.internal:4000'}`
      };
    } catch (error) {
      return { 
        connected: false, 
        error: error.message || 'Error connecting to WAHA API'
      };
    }
  }

  static async sendNotification(phoneNumber, message) {
    try {
      // Format nomor: pastikan format internasional (62 untuk Indonesia)
      let formattedPhone = phoneNumber.replace(/^0/, '62');
      if (!formattedPhone.startsWith('62')) {
        formattedPhone = `62${formattedPhone}`;
      }

      console.log('📱 Mengirim WhatsApp ke:', formattedPhone);
      console.log('📝 Pesan:', message.substring(0, 50) + '...');

      // WAHA API endpoint untuk send message
      // Coba beberapa endpoint yang umum digunakan WAHA
      let response;
      let lastError;
      
      // Endpoint 1: /api/sendText (standar WAHA dengan format chatId)
      try {
        console.log('🔄 Mencoba endpoint: /api/sendText (format chatId)');
        response = await wahaClient.post('/api/sendText', {
          chatId: `${formattedPhone}@c.us`,
          text: message,
          session: 'default'
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/sendText (chatId)');
        return { success: true, data: response.data };
      } catch (error1) {
        lastError = error1;
        console.log('❌ /api/sendText (chatId) gagal:', error1.message);
        if (error1.response) {
          console.log('❌ Response status:', error1.response.status);
          console.log('❌ Response data:', error1.response.data);
        }
      }

      // Endpoint 2: /api/sendText (format phone)
      try {
        console.log('🔄 Mencoba endpoint: /api/sendText (format phone)');
        response = await wahaClient.post('/api/sendText', {
          phone: formattedPhone,
          message: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/sendText (phone)');
        return { success: true, data: response.data };
      } catch (error2) {
        lastError = error2;
        console.log('❌ /api/sendText (phone) gagal:', error2.message);
        if (error2.response) {
          console.log('❌ Response status:', error2.response.status);
          console.log('❌ Response data:', error2.response.data);
        }
      }

      // Endpoint 3: /api/v1/sendText (format chatId)
      try {
        console.log('🔄 Mencoba endpoint: /api/v1/sendText (format chatId)');
        response = await wahaClient.post('/api/v1/sendText', {
          chatId: `${formattedPhone}@c.us`,
          text: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/v1/sendText (chatId)');
        return { success: true, data: response.data };
      } catch (error3) {
        lastError = error3;
        console.log('❌ /api/v1/sendText (chatId) gagal:', error3.message);
        if (error3.response) {
          console.log('❌ Response status:', error3.response.status);
          console.log('❌ Response data:', error3.response.data);
        }
      }

      // Endpoint 4: /api/v1/sendText (format phone)
      try {
        console.log('🔄 Mencoba endpoint: /api/v1/sendText (format phone)');
        response = await wahaClient.post('/api/v1/sendText', {
          phone: formattedPhone,
          message: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/v1/sendText (phone)');
        return { success: true, data: response.data };
      } catch (error4) {
        lastError = error4;
        console.log('❌ /api/v1/sendText (phone) gagal:', error4.message);
        if (error4.response) {
          console.log('❌ Response status:', error4.response.status);
          console.log('❌ Response data:', error4.response.data);
        }
      }

      // Endpoint 5: /api/sendMessage (alternatif)
      try {
        console.log('🔄 Mencoba endpoint: /api/sendMessage');
        response = await wahaClient.post('/api/sendMessage', {
          phone: formattedPhone,
          text: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/sendMessage');
        return { success: true, data: response.data };
      } catch (error5) {
        lastError = error5;
        console.log('❌ /api/sendMessage gagal:', error5.message);
        if (error5.response) {
          console.log('❌ Response status:', error5.response.status);
          console.log('❌ Response data:', error5.response.data);
        }
      }

      // Endpoint 6: Coba dengan format yang mungkin digunakan WAHA custom
      // Beberapa WAHA menggunakan format: /api/v1/sessions/default/sendText
      try {
        console.log('🔄 Mencoba endpoint: /api/v1/sessions/default/sendText');
        response = await wahaClient.post('/api/v1/sessions/default/sendText', {
          chatId: `${formattedPhone}@c.us`,
          text: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/v1/sessions/default/sendText');
        return { success: true, data: response.data };
      } catch (error6) {
        lastError = error6;
        console.log('❌ /api/v1/sessions/default/sendText gagal:', error6.message);
        if (error6.response) {
          console.log('❌ Response status:', error6.response.status);
          console.log('❌ Response data:', error6.response.data);
        }
      }

      // Endpoint 7: Coba format dengan phone langsung
      try {
        console.log('🔄 Mencoba endpoint: /api/v1/sessions/default/sendText (phone)');
        response = await wahaClient.post('/api/v1/sessions/default/sendText', {
          phone: formattedPhone,
          text: message
        }, {
          headers: {
            [WAHA_HEADER_KEY]: WAHA_HEADER_VALUE
          }
        });
        console.log('✅ Berhasil mengirim via /api/v1/sessions/default/sendText (phone)');
        return { success: true, data: response.data };
      } catch (error7) {
        lastError = error7;
        console.log('❌ /api/v1/sessions/default/sendText (phone) gagal:', error7.message);
        if (error7.response) {
          console.log('❌ Response status:', error7.response.status);
          console.log('❌ Response data:', error7.response.data);
        }
      }

      // Jika semua endpoint gagal, throw error terakhir
      console.error('❌ Semua endpoint gagal. Error terakhir:', lastError?.message);
      console.error('⚠️  PERHATIAN: Semua endpoint WAHA standar mengembalikan 404.');
      console.error('⚠️  Kemungkinan WAHA Anda menggunakan format endpoint yang berbeda.');
      console.error('⚠️  Silakan cek dokumentasi WAHA Anda atau coba akses:');
      console.error(`⚠️  ${process.env.WAHA_API_URL || 'http://host.docker.internal:4000'}`);
      throw lastError;

    } catch (error) {
      console.error('❌ WAHA API Error:', error.message);
      console.error('❌ WAHA API Error Details:', error.response?.data);
      console.error('❌ WAHA API Status:', error.response?.status);
      console.error('❌ WAHA API URL:', process.env.WAHA_API_URL);
      console.error('❌ Phone Number:', phoneNumber);
      return { 
        success: false, 
        error: error.response?.data || error.message 
      };
    }
  }

  static async sendQueueNotification(antrianId, phoneNumber = null) {
    try {
      const antrian = await Antrian.findById(antrianId);
      if (!antrian) {
        return { success: false, error: 'Antrian tidak ditemukan' };
      }

      let noHp = phoneNumber;

      // Jika no_hp tidak diberikan, coba ambil dari database pengunjung (jika ada NIM)
      if (!noHp && antrian.nim) {
        const Pengunjung = (await import('../models/Mahasiswa.js')).default;
        const pengunjung = await Pengunjung.findByNim(antrian.nim);
        if (pengunjung && pengunjung.no_hp) {
          noHp = pengunjung.no_hp;
        }
      }

      // Jika masih tidak ada no_hp, skip notifikasi
      if (!noHp) {
        return { success: false, error: 'Nomor HP tidak ditemukan' };
      }

      // Hitung posisi antrian (hanya jika status masih Menunggu)
      let queuePosition = null;
      if (antrian.status === 'Menunggu') {
        queuePosition = await Antrian.getQueuePosition(antrianId);
      }

      // Buat pesan notifikasi
      let message = `Halo ${antrian.nama_mahasiswa},\n\n`;
      message += `Nomor antrian Anda: ${antrian.nomor_antrian}\n`;
      message += `Jenis layanan: ${antrian.jenis_layanan}\n`;
      
      if (queuePosition) {
        message += `Posisi antrian: ${queuePosition.position} dari ${queuePosition.total}\n`;
        message += `Estimasi waktu: ~${Math.ceil(antrian.estimasi_waktu)} menit\n`;
      }
      
      message += `\nSilakan menunggu, Anda akan dipanggil segera.\n\n`;
      message += `Terima kasih.`;

      console.log('📤 Memulai pengiriman notifikasi WhatsApp...');
      console.log('📱 Nomor HP:', noHp);
      console.log('📝 Pesan:', message);
      const result = await this.sendNotification(noHp, message);

      if (result.success) {
        console.log('✅ Notifikasi WhatsApp berhasil dikirim');
        await Antrian.updateNotifikasi(antrianId, true);
      } else {
        console.error('❌ Gagal mengirim notifikasi WhatsApp:', result.error);
      }

      return result;
    } catch (error) {
      console.error('Error sending queue notification:', error);
      return { success: false, error: error.message };
    }
  }

  static async sendAlmostTurnNotification(antrianId, phoneNumber = null) {
    try {
      const antrian = await Antrian.findById(antrianId);
      if (!antrian) {
        return { success: false, error: 'Antrian tidak ditemukan' };
      }

      let noHp = phoneNumber;

      // Jika no_hp tidak diberikan, coba ambil dari database pengunjung (jika ada NIM)
      if (!noHp && antrian.nim) {
        const Pengunjung = (await import('../models/Mahasiswa.js')).default;
        const pengunjung = await Pengunjung.findByNim(antrian.nim);
        if (pengunjung && pengunjung.no_hp) {
          noHp = pengunjung.no_hp;
        }
      }

      if (!noHp) {
        return { success: false, error: 'Nomor HP tidak ditemukan' };
      }

      const message = `Halo ${antrian.nama_mahasiswa},\n\n` +
        `Nomor antrian Anda: ${antrian.nomor_antrian}\n` +
        `Hampir giliran Anda! Silakan bersiap-siap.\n\n` +
        `Terima kasih.`;

      return await this.sendNotification(noHp, message);
    } catch (error) {
      console.error('Error sending almost turn notification:', error);
      return { success: false, error: error.message };
    }
  }
}

export default WAHAService;
