import { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

const QRScanner = ({ onScan, onError }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanning, setScanning] = useState(false);
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  useEffect(() => {
    // Request camera permission
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then(() => setHasPermission(true))
      .catch(() => setHasPermission(false));

    return () => {
      // Cleanup on unmount
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (hasPermission && scannerRef.current && !scanning) {
      startScanning();
    }

    return () => {
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
    };
  }, [hasPermission, scanning]);

  const startScanning = async () => {
    if (!scannerRef.current) return;

    try {
      const html5QrCode = new Html5Qrcode(scannerRef.current.id);
      html5QrCodeRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        (decodedText, decodedResult) => {
          // Success callback
          try {
            const data = JSON.parse(decodedText);
            onScan(data);
          } catch (error) {
            // If not JSON, treat as direct URL
            onScan({ url: decodedText });
          }
        },
        (errorMessage) => {
          // Error callback - ignore most errors as they're just scanning attempts
        }
      );

      setScanning(true);
    } catch (error) {
      console.error('Error starting QR scanner:', error);
      if (onError) {
        onError(error);
      }
    }
  };

  const stopScanning = async () => {
    if (html5QrCodeRef.current) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current.clear();
        html5QrCodeRef.current = null;
        setScanning(false);
      } catch (error) {
        console.error('Error stopping scanner:', error);
      }
    }
  };

  if (hasPermission === false) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600 text-sm">
          Akses kamera ditolak. Silakan izinkan akses kamera untuk menggunakan scanner QR.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="relative w-full aspect-square bg-black rounded-lg overflow-hidden">
        {hasPermission && (
          <div
            id="qr-reader"
            ref={scannerRef}
            className="w-full h-full"
          />
        )}
        {hasPermission === null && (
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <p>Meminta akses kamera...</p>
          </div>
        )}
      </div>
      {scanning && (
        <div className="mt-2 flex justify-center">
          <button
            onClick={stopScanning}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
          >
            Stop Scanner
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
