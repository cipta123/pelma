import api from './api.js';

export const getMahasiswaByNim = async (nim) => {
  // Try pengunjung endpoint first, fallback to mahasiswa for backward compatibility
  try {
    const response = await api.get(`/pengunjung/${nim}`);
    return response.data;
  } catch (error) {
    const response = await api.get(`/mahasiswa/${nim}`);
    return response.data;
  }
};

export const createMahasiswa = async (data) => {
  // Try pengunjung endpoint first, fallback to mahasiswa for backward compatibility
  try {
    const response = await api.post('/pengunjung', data);
    return response.data;
  } catch (error) {
    const response = await api.post('/mahasiswa', data);
    return response.data;
  }
};

