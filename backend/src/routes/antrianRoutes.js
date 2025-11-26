import express from 'express';
import AntrianController from '../controllers/antrianController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/daftar', AntrianController.daftar);
router.get('/current', AntrianController.getCurrent);
router.get('/monitor', AntrianController.getMonitor);
router.get('/:id', AntrianController.getById);

// Protected routes (petugas only)
router.get('/hari-ini/list', authenticateToken, AntrianController.getHariIni);
router.get('/hari-ini/search', authenticateToken, AntrianController.search);
router.put('/:id/panggil', authenticateToken, requireRole(['admin', 'petugas']), AntrianController.panggil);
router.put('/:id/proses', authenticateToken, requireRole(['admin', 'petugas']), AntrianController.proses);
router.put('/:id/selesai', authenticateToken, requireRole(['admin', 'petugas']), AntrianController.selesai);
router.put('/:id/eskalasi', authenticateToken, requireRole(['admin']), AntrianController.eskalasi);
router.put('/:id/note-eskalasi', authenticateToken, requireRole(['admin', 'petugas']), AntrianController.updateNoteEskalasi);
router.post('/:id/paraf', AntrianController.paraf);

export default router;



