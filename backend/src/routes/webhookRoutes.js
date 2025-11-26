import express from 'express';
import WebhookController from '../controllers/webhookController.js';

const router = express.Router();

// WAHA webhook endpoint untuk menerima callback
router.post('/waha', WebhookController.handleWAHA);

export default router;



