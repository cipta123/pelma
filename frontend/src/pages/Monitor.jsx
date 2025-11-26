import { useState, useEffect } from 'react';
import { getMonitorData } from '../services/antrianService';

const Monitor = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000); // Update every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      // Gunakan tanggal WIB (Asia/Jakarta)
      const now = new Date();
      const tanggal = now.toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }); // Format: YYYY-MM-DD
      const response = await getMonitorData(tanggal);
      if (response.success) {
        setData(response.data);
      }
    } catch (error) {
      console.error('Error fetch monitor data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto"></div>
          <p className="mt-4 text-white text-xl">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2">SISTEM ANTRIAN MAHASISWA</h1>
          <p className="text-2xl text-gray-300">
            {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Stats */}
        {data?.stats && (
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-yellow-500 rounded-lg p-6 text-center">
              <p className="text-4xl font-bold">{data.stats.menunggu}</p>
              <p className="text-xl mt-2">Menunggu</p>
            </div>
            <div className="bg-blue-500 rounded-lg p-6 text-center">
              <p className="text-4xl font-bold">{data.stats.diproses}</p>
              <p className="text-xl mt-2">Diproses</p>
            </div>
            <div className="bg-green-500 rounded-lg p-6 text-center">
              <p className="text-4xl font-bold">{data.stats.selesai}</p>
              <p className="text-xl mt-2">Selesai</p>
            </div>
          </div>
        )}

        {/* Current Queue */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 text-center">ANTRIAN SAAT INI</h2>
          {data?.antrian && data.antrian.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {data.antrian.map((item) => (
                <div
                  key={item.id_antrian}
                  className={`p-4 rounded-lg text-center ${
                    item.status === 'Diproses'
                      ? 'bg-blue-600 border-4 border-blue-400'
                      : 'bg-gray-700'
                  }`}
                >
                  <p className="text-3xl font-bold mb-2">{item.nomor_antrian}</p>
                  <p className="text-sm text-gray-300">{item.nama_mahasiswa}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.jenis_layanan}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-2xl text-gray-400">Tidak ada antrian</p>
            </div>
          )}
        </div>

        {/* Next Queue */}
        {data?.antrian && data.antrian.filter(a => a.status === 'Menunggu').length > 0 && (
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-center">ANTRIAN BERIKUTNYA</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {data.antrian
                .filter(a => a.status === 'Menunggu')
                .slice(0, 8)
                .map((item) => (
                  <div key={item.id_antrian} className="bg-gray-700 p-3 rounded-lg text-center">
                    <p className="text-xl font-bold">{item.nomor_antrian}</p>
                    <p className="text-xs text-gray-300 mt-1">{item.nama_mahasiswa}</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Monitor;



