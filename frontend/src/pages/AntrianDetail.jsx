import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAntrianById, updateProses, selesaiAntrian, simpanParafMahasiswa } from '../services/antrianService';
import { getCurrentUser } from '../services/authService';
import SignaturePad from '../components/SignaturePad';

const AntrianDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [antrian, setAntrian] = useState(null);
  const [loading, setLoading] = useState(true);
  const [prosesLayanan, setProsesLayanan] = useState('');
  const [penyelesaian, setPenyelesaian] = useState('');
  const [parafPetugas, setParafPetugas] = useState('');
  const [parafMahasiswa, setParafMahasiswa] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/petugas/login');
      return;
    }

    fetchAntrian();
  }, [id, navigate, user]);

  const fetchAntrian = async () => {
    try {
      const response = await getAntrianById(id);
      if (response.success) {
        setAntrian(response.data);
        setProsesLayanan(response.data.proses_layanan || '');
        setPenyelesaian(response.data.penyelesaian || '');
        setParafPetugas(response.data.paraf_petugas || '');
        setParafMahasiswa(response.data.paraf_mahasiswa || '');
      }
    } catch (error) {
      console.error('Error fetch antrian:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProses = async () => {
    setSaving(true);
    try {
      const response = await updateProses(id, prosesLayanan, user.id);
      if (response.success) {
        alert('Proses layanan berhasil diupdate');
        fetchAntrian();
      } else {
        alert('Gagal mengupdate proses: ' + response.message);
      }
    } catch (error) {
      console.error('Error update proses:', error);
      alert('Terjadi kesalahan');
    } finally {
      setSaving(false);
    }
  };

  const handleSelesai = async () => {
    if (!penyelesaian.trim()) {
      alert('Penyelesaian wajib diisi');
      return;
    }

    if (!window.confirm('Selesaikan antrian ini?')) return;

    setSaving(true);
    try {
      const response = await selesaiAntrian(id, penyelesaian, parafPetugas, user.id);
      if (response.success) {
        alert('Antrian berhasil diselesaikan');
        navigate('/petugas/dashboard');
      } else {
        alert('Gagal menyelesaikan antrian: ' + response.message);
      }
    } catch (error) {
      console.error('Error selesai antrian:', error);
      alert('Terjadi kesalahan');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveParafMahasiswa = async (signature) => {
    setSaving(true);
    try {
      const response = await simpanParafMahasiswa(id, signature);
      if (response.success) {
        setParafMahasiswa(signature);
        alert('Paraf mahasiswa berhasil disimpan');
      } else {
        alert('Gagal menyimpan paraf: ' + response.message);
      }
    } catch (error) {
      console.error('Error save paraf:', error);
      alert('Terjadi kesalahan');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat data...</p>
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
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <button
              onClick={() => navigate('/petugas/dashboard')}
              className="text-primary-600 hover:text-primary-700 mb-4 flex items-center"
            >
              ← Kembali
            </button>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{antrian.nomor_antrian}</h1>
                <p className="text-gray-600">{antrian.nama_mahasiswa}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(antrian.status)}`}>
                {antrian.status}
              </span>
            </div>
          </div>

          {/* Info Antrian */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Informasi Antrian</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {antrian.nim && (
                <div>
                  <label className="text-gray-500">NIM</label>
                  <p className="font-medium">{antrian.nim}</p>
                </div>
              )}
              <div>
                <label className="text-gray-500">Program Studi</label>
                <p className="font-medium">{antrian.program_studi || '-'}</p>
              </div>
              <div>
                <label className="text-gray-500">Jenis Layanan</label>
                <p className="font-medium">{antrian.jenis_layanan}</p>
              </div>
              <div>
                <label className="text-gray-500">Tanggal</label>
                <p className="font-medium">{new Date(antrian.tanggal).toLocaleDateString('id-ID')}</p>
              </div>
            </div>
          </div>

          {/* Proses Layanan */}
          {antrian.status !== 'Menunggu' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Proses Layanan</h2>
              <textarea
                value={prosesLayanan}
                onChange={(e) => setProsesLayanan(e.target.value)}
                placeholder="Tuliskan proses layanan yang dilakukan..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-4"
              />
              <button
                onClick={handleUpdateProses}
                disabled={saving}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {saving ? 'Menyimpan...' : 'Update Proses'}
              </button>
            </div>
          )}

          {/* Penyelesaian */}
          {antrian.status === 'Diproses' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Penyelesaian</h2>
              <textarea
                value={penyelesaian}
                onChange={(e) => setPenyelesaian(e.target.value)}
                placeholder="Tuliskan hasil penyelesaian layanan..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-4"
                required
              />
            </div>
          )}

          {/* Paraf Petugas */}
          {antrian.status !== 'Menunggu' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Paraf Petugas</h2>
              {parafPetugas ? (
                <div className="mb-4">
                  <img src={parafPetugas} alt="Paraf Petugas" className="border border-gray-300 rounded" />
                </div>
              ) : (
                <SignaturePad
                  onSave={setParafPetugas}
                  label="Tanda Tangan Petugas"
                />
              )}
            </div>
          )}

          {/* Paraf Mahasiswa */}
          {antrian.status === 'Selesai' && !antrian.paraf_mahasiswa && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Paraf Mahasiswa</h2>
              <SignaturePad
                onSave={handleSaveParafMahasiswa}
                label="Tanda Tangan Mahasiswa"
              />
            </div>
          )}

          {antrian.paraf_mahasiswa && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Paraf Mahasiswa</h2>
              <img src={antrian.paraf_mahasiswa} alt="Paraf Mahasiswa" className="border border-gray-300 rounded" />
            </div>
          )}

          {/* Actions */}
          {antrian.status === 'Diproses' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <button
                onClick={handleSelesai}
                disabled={saving || !penyelesaian.trim()}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {saving ? 'Menyelesaikan...' : 'Selesaikan Antrian'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AntrianDetail;

