// Controller untuk handle webhook dari WAHA
// Jika WAHA mengirim callback/status update, bisa dihandle di sini

class WebhookController {
  static async handleWAHA(req, res) {
    try {
      // Log webhook data untuk debugging
      console.log('WAHA Webhook received:', JSON.stringify(req.body, null, 2));
      console.log('WAHA Webhook headers:', req.headers);

      // Handle webhook data sesuai kebutuhan
      // Contoh: update status notifikasi jika ada callback dari WAHA
      
      res.status(200).json({ 
        success: true, 
        message: 'Webhook received' 
      });
    } catch (error) {
      console.error('Error handling WAHA webhook:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error processing webhook' 
      });
    }
  }
}

export default WebhookController;



