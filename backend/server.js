import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import antrianRoutes from './src/routes/antrianRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import pengunjungRoutes from './src/routes/mahasiswaRoutes.js';
import jenisLayananRoutes from './src/routes/jenisLayananRoutes.js';
import webhookRoutes from './src/routes/webhookRoutes.js';
import WAHAService from './src/services/wahaService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/antrian', antrianRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/pengunjung', pengunjungRoutes);
app.use('/api/mahasiswa', pengunjungRoutes); // Backward compatibility
app.use('/api/jenis-layanan', jenisLayananRoutes);
app.use('/api/webhook', webhookRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// WAHA API Test endpoints
app.get('/api/test-waha', async (req, res) => {
  try {
    const testResult = await WAHAService.testConnection();
    if (testResult.connected) {
      res.json({
        success: true,
        message: 'WAHA API is running and accessible',
        data: testResult
      });
    } else {
      res.status(503).json({
        success: false,
        message: 'WAHA API is not running or not accessible',
        data: testResult
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error testing WAHA connection',
      error: error.message
    });
  }
});

app.post('/api/test-waha-send', async (req, res) => {
  try {
    const { phone, message } = req.body;
    
    if (!phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Phone dan message wajib diisi'
      });
    }

    const result = await WAHAService.sendNotification(phone, message);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Pesan berhasil dikirim via WAHA',
        data: result.data
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Gagal mengirim pesan via WAHA',
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error testing WAHA send',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

