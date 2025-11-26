import QRCode from 'qrcode';

class QRGenerator {
  static async generateQRCode(data) {
    try {
      const qrCodeDataURL = await QRCode.toDataURL(JSON.stringify(data), {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      return qrCodeDataURL;
    } catch (error) {
      console.error('Error generating QR code:', error);
      throw error;
    }
  }

  static async generateQRCodeForRegistration(baseUrl) {
    const data = {
      type: 'registration',
      url: `${baseUrl}/daftar`,
      timestamp: Date.now()
    };
    return await this.generateQRCode(data);
  }

  static parseQRCodeData(qrData) {
    try {
      return JSON.parse(qrData);
    } catch (error) {
      return null;
    }
  }
}

export default QRGenerator;



