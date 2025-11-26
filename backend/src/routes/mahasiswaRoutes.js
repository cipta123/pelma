import express from 'express';
import PengunjungController from '../controllers/mahasiswaController.js';

const router = express.Router();

router.get('/:nim', PengunjungController.getByNim);
router.post('/', PengunjungController.create);

export default router;

