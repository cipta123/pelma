import express from 'express';
import JenisLayananController from '../controllers/jenisLayananController.js';

const router = express.Router();

router.get('/', JenisLayananController.getAll);

export default router;



