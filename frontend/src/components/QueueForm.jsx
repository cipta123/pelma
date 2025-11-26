import { useState, useEffect } from 'react';
import { getMahasiswaByNim } from '../services/mahasiswaService';
import api from '../services/api';

const QueueForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    nim: '',
    nama_mahasiswa: '',
    jenis_layanan: '',
    detail_layanan: '',
    status_perwakilan: false,
    nama_perwakili: '',
    no_hp: ''
  });

  const [autoFilled, setAutoFilled] = useState(false);
  const [jenisLayanan, setJenisLayanan] = useState([]);
  const [loadingLayanan, setLoadingLayanan] = useState(true);

  useEffect(() => {
    const fetchJenisLayanan = async () => {
      try {
        setLoadingLayanan(true);
        const response = await api.get('/jenis-layanan');
        if (response.data.success) {
          // Hapus duplikat berdasarkan nama_layanan (jika ada)
          const uniqueLayanan = response.data.data.reduce((acc, current) => {
            const existing = acc.find(item => item.nama_layanan === current.nama_layanan);
            if (!existing) {
              acc.push(current);
            }
            return acc;
          }, []);
          setJenisLayanan(uniqueLayanan);
        }
      } catch (error) {
        console.error('Error fetch jenis layanan:', error);
      } finally {
        setLoadingLayanan(false);
      }
    };
    fetchJenisLayanan();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNimBlur = async () => {
    // Hanya auto-fill jika NIM diisi (minimal 8 karakter)
    if (formData.nim && formData.nim.trim().length >= 8) {
      try {
        const response = await getMahasiswaByNim(formData.nim.trim());
        if (response.success && response.data) {
          setFormData(prev => ({
            ...prev,
            nama_mahasiswa: response.data.nama || prev.nama_mahasiswa,
            no_hp: response.data.no_hp || prev.no_hp
          }));
          setAutoFilled(true);
        }
      } catch (error) {
        // NIM tidak ditemukan, biarkan user isi manual
        setAutoFilled(false);
      }
    } else if (!formData.nim || formData.nim.trim().length === 0) {
      // Jika NIM dikosongkan, reset auto-filled flag
      setAutoFilled(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nama <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nama_mahasiswa"
          value={formData.nama_mahasiswa}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Nama lengkap"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          NIM <span className="text-gray-400 text-xs">(Opsional - kosongkan jika bukan mahasiswa)</span>
        </label>
        <input
          type="text"
          name="nim"
          value={formData.nim}
          onChange={handleChange}
          onBlur={handleNimBlur}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Masukkan NIM (opsional)"
        />
        {autoFilled && (
          <p className="mt-1 text-xs text-green-600">Data mahasiswa berhasil diisi otomatis</p>
        )}
        <p className="mt-1 text-xs text-gray-500">Kosongkan jika Anda bukan mahasiswa</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Jenis Layanan <span className="text-red-500">*</span>
        </label>
        <select
          name="jenis_layanan"
          value={formData.jenis_layanan}
          onChange={handleChange}
          required
          disabled={loadingLayanan}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <option value="">
            {loadingLayanan ? 'Memuat...' : 'Pilih jenis layanan'}
          </option>
          {jenisLayanan.map((layanan) => (
            <option key={layanan.id} value={layanan.nama_layanan}>
              {layanan.nama_layanan}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Detail Layanan <span className="text-gray-400 text-xs">(Opsional)</span>
        </label>
        <textarea
          name="detail_layanan"
          value={formData.detail_layanan}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Jelaskan detail layanan yang dibutuhkan (opsional)"
        />
        <p className="mt-1 text-xs text-gray-500">
          Tambahkan detail atau keterangan tambahan tentang layanan yang dibutuhkan
        </p>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          name="status_perwakilan"
          id="status_perwakilan"
          checked={formData.status_perwakilan}
          onChange={handleChange}
          className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
        />
        <label htmlFor="status_perwakilan" className="ml-2 text-sm text-gray-700">
          Saya mewakilkan orang lain
        </label>
      </div>

      {formData.status_perwakilan && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama yang Diwakilkan
          </label>
          <input
            type="text"
            name="nama_perwakili"
            value={formData.nama_perwakili}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Nama yang diwakilkan"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          No. HP <span className="text-primary-600">(untuk notifikasi WhatsApp)</span>
        </label>
        <input
          type="tel"
          name="no_hp"
          value={formData.no_hp}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="08xxxxxxxxxx"
        />
        <p className="mt-1 text-xs text-gray-500">
          Masukkan nomor HP untuk menerima notifikasi antrian via WhatsApp
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Mendaftarkan...' : 'Daftar Antrian'}
      </button>
    </form>
  );
};

export default QueueForm;
