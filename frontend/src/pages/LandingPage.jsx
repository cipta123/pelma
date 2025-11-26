import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QueueForm from '../components/QueueForm';
import { daftarAntrian } from '../services/antrianService';

const LandingPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    try {
      const response = await daftarAntrian(formData);
      if (response.success) {
        navigate(`/antrian/${response.data.id_antrian}`);
      } else {
        alert('Gagal mendaftarkan antrian: ' + response.message);
      }
    } catch (error) {
      console.error('Error daftar antrian:', error);
      alert('Terjadi kesalahan saat mendaftarkan antrian');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Sistem Antrian Mahasiswa
            </h1>
            <p className="text-gray-600">
              Daftar antrian untuk layanan kampus
            </p>
          </div>

          {/* Form Pendaftaran */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Form Pendaftaran</h2>
            <QueueForm onSubmit={handleFormSubmit} loading={loading} />
          </div>

          {/* Footer Links */}
          <div className="mt-6 text-center space-y-2">
            <a
              href="/monitor"
              className="block text-primary-600 hover:text-primary-700 text-sm"
            >
              Lihat Display Monitor
            </a>
            <a
              href="/petugas/login"
              className="block text-gray-600 hover:text-gray-700 text-sm"
            >
              Login Petugas
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

