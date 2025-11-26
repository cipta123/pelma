import api from './api.js';

export const daftarAntrian = async (data) => {
  const response = await api.post('/antrian/daftar', data);
  return response.data;
};

export const getAntrianById = async (id) => {
  const response = await api.get(`/antrian/${id}`);
  return response.data;
};

export const getCurrentQueue = async () => {
  const response = await api.get('/antrian/current');
  return response.data;
};

export const getAntrianHariIni = async (tanggal) => {
  const response = await api.get('/antrian/hari-ini/list', { params: { tanggal } });
  return response.data;
};

export const searchAntrian = async (query, tanggal) => {
  const response = await api.get('/antrian/hari-ini/search', { params: { q: query, tanggal } });
  return response.data;
};

export const panggilAntrian = async (id, idPetugas) => {
  const response = await api.put(`/antrian/${id}/panggil`, { id_petugas: idPetugas });
  return response.data;
};

export const updateProses = async (id, prosesLayanan, idPetugas) => {
  const response = await api.put(`/antrian/${id}/proses`, {
    proses_layanan: prosesLayanan,
    id_petugas: idPetugas
  });
  return response.data;
};

export const selesaiAntrian = async (id, penyelesaian, parafPetugas, idPetugas) => {
  const response = await api.put(`/antrian/${id}/selesai`, {
    penyelesaian,
    paraf_petugas: parafPetugas,
    id_petugas: idPetugas
  });
  return response.data;
};

export const simpanParafMahasiswa = async (id, parafMahasiswa) => {
  const response = await api.post(`/antrian/${id}/paraf`, { paraf_mahasiswa: parafMahasiswa });
  return response.data;
};

export const getMonitorData = async (tanggal) => {
  const response = await api.get('/antrian/monitor', { params: { tanggal } });
  return response.data;
};

export const setEskalasi = async (id, idPetugas) => {
  const response = await api.put(`/antrian/${id}/eskalasi`, {
    id_petugas: idPetugas
  });
  return response.data;
};

export const updateNoteEskalasi = async (id, noteEskalasi, idPetugas) => {
  const response = await api.put(`/antrian/${id}/note-eskalasi`, {
    note_eskalasi: noteEskalasi,
    id_petugas: idPetugas
  });
  return response.data;
};



