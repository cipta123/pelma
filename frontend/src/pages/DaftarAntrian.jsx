import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QueueForm from '../components/QueueForm';
import { daftarAntrian } from '../services/antrianService';

const DaftarAntrian = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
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
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="mb-6">
              <button
                onClick={() => navigate('/')}
                className="text-primary-600 hover:text-primary-700 mb-4 flex items-center"
              >
                ← Kembali
              </button>
              <h1 className="text-2xl font-bold text-gray-900">
                Pendaftaran Antrian
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Isi form di bawah untuk mendaftar antrian
              </p>
            </div>
            <QueueForm onSubmit={handleSubmit} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DaftarAntrian;



