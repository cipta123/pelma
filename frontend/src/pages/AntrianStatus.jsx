import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAntrianById } from '../services/antrianService';

const AntrianStatus = () => {
  const { id } = useParams();
  const [antrian, setAntrian] = useState(null);
  const [loading, setLoading] = useState(true);
  const [queuePosition, setQueuePosition] = useState(null);

  useEffect(() => {
    const fetchAntrian = async () => {
      try {
        const response = await getAntrianById(id);
        if (response.success) {
          setAntrian(response.data);
          setQueuePosition(response.data.queuePosition);
        }
      } catch (error) {
        console.error('Error fetch antrian:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAntrian();
    // Poll for updates every 5 seconds
    const interval = setInterval(fetchAntrian, 5000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat data antrian...</p>
        </div>
      </div>
    );
  }

  if (!antrian) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Antrian tidak ditemukan</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-yellow-100 text-yellow-800';
      case 'Diproses':
        return 'bg-blue-100 text-blue-800';
      case 'Selesai':
        return 'bg-green-100 text-green-800';
      case 'Batal':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Nomor Antrian */}
            <div className="text-center mb-6">
              <div className="inline-block bg-primary-100 rounded-full p-4 mb-4">
                <span className="text-4xl font-bold text-primary-600">
                  {antrian.nomor_antrian}
                </span>
              </div>
              <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(antrian.status)}`}>
                {antrian.status}
              </div>
            </div>

            {/* Queue Position */}
            {queuePosition && antrian.status === 'Menunggu' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-center text-sm text-yellow-800">
                  Posisi antrian: <span className="font-bold">{queuePosition.position}</span> dari{' '}
                  <span className="font-bold">{queuePosition.total}</span>
                </p>
                <p className="text-center text-xs text-yellow-700 mt-1">
                  Estimasi waktu: ~{Math.ceil(antrian.estimasi_waktu)} menit
                </p>
              </div>
            )}

            {/* Info Antrian */}
            <div className="space-y-3 mb-6">
              <div>
                <label className="text-xs text-gray-500">Nama</label>
                <p className="font-medium">{antrian.nama_mahasiswa}</p>
              </div>
              {antrian.nim && (
                <div>
                  <label className="text-xs text-gray-500">NIM</label>
                  <p className="font-medium">{antrian.nim}</p>
                </div>
              )}
              {antrian.program_studi && (
                <div>
                  <label className="text-xs text-gray-500">Program Studi</label>
                  <p className="font-medium">{antrian.program_studi}</p>
                </div>
              )}
              <div>
                <label className="text-xs text-gray-500">Jenis Layanan</label>
                <p className="font-medium">{antrian.jenis_layanan}</p>
              </div>
              {antrian.status_perwakilan && antrian.nama_perwakili && (
                <div>
                  <label className="text-xs text-gray-500">Diwakilkan oleh</label>
                  <p className="font-medium">{antrian.nama_perwakili}</p>
                </div>
              )}
            </div>

            {/* Status Messages */}
            {antrian.status === 'Menunggu' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-800 text-center">
                  Silakan menunggu. Anda akan menerima notifikasi WhatsApp ketika hampir giliran.
                </p>
              </div>
            )}

            {antrian.status === 'Diproses' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-green-800 text-center">
                  Antrian Anda sedang diproses. Silakan menuju loket.
                </p>
              </div>
            )}

            {antrian.status === 'Selesai' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-green-800 text-center">
                  Layanan telah selesai. Terima kasih!
                </p>
                {antrian.penyelesaian && (
                  <p className="text-xs text-green-700 mt-2">{antrian.penyelesaian}</p>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                Refresh Status
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AntrianStatus;

