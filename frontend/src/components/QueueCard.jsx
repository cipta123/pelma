import { useState } from 'react';
import { updateProses, selesaiAntrian, setEskalasi, updateNoteEskalasi } from '../services/antrianService';

const QueueCard = ({ antrian, onClick, showActions = false, onPanggil, onDetail, onUpdate, user }) => {
  const [showProsesForm, setShowProsesForm] = useState(false);
  const [showPenyelesaianForm, setShowPenyelesaianForm] = useState(false);
  const [showNoteEskalasiForm, setShowNoteEskalasiForm] = useState(false);
  const [prosesLayanan, setProsesLayanan] = useState(antrian.proses_layanan || '');
  const [penyelesaian, setPenyelesaian] = useState(antrian.penyelesaian || '');
  const [noteEskalasi, setNoteEskalasi] = useState(antrian.note_eskalasi || '');
  const [loading, setLoading] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border-amber-300/50 shadow-amber-100/50';
      case 'Diproses':
        return 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 border-blue-300/50 shadow-blue-100/50';
      case 'Eskalasi':
        return 'bg-gradient-to-r from-orange-50 to-orange-100 text-orange-800 border-orange-300/50 shadow-orange-100/50';
      case 'Selesai':
        return 'bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-300/50 shadow-emerald-100/50';
      case 'Batal':
        return 'bg-gradient-to-r from-red-50 to-red-100 text-red-800 border-red-300/50 shadow-red-100/50';
      default:
        return 'bg-gradient-to-r from-slate-50 to-slate-100 text-slate-800 border-slate-300/50 shadow-slate-100/50';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-amber-500 text-white';
      case 'Diproses':
        return 'bg-blue-500 text-white';
      case 'Eskalasi':
        return 'bg-orange-500 text-white';
      case 'Selesai':
        return 'bg-emerald-500 text-white';
      case 'Batal':
        return 'bg-red-500 text-white';
      default:
        return 'bg-slate-500 text-white';
    }
  };

  const handleSaveProses = async (e) => {
    e.stopPropagation();
    if (!prosesLayanan.trim()) {
      alert('Proses layanan tidak boleh kosong');
      return;
    }

    setLoading(true);
    try {
      const response = await updateProses(antrian.id_antrian, prosesLayanan, user?.id);
      if (response.success) {
        setShowProsesForm(false);
        if (onUpdate) onUpdate();
        alert('Proses layanan berhasil disimpan');
      } else {
        alert('Gagal menyimpan: ' + response.message);
      }
    } catch (error) {
      console.error('Error save proses:', error);
      alert('Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePenyelesaian = async (e) => {
    e.stopPropagation();
    if (!penyelesaian.trim()) {
      alert('Penyelesaian tidak boleh kosong');
      return;
    }

    setLoading(true);
    try {
      const response = await selesaiAntrian(antrian.id_antrian, penyelesaian, null, user?.id);
      if (response.success) {
        setShowPenyelesaianForm(false);
        if (onUpdate) onUpdate();
        alert('Penyelesaian berhasil disimpan dan antrian diselesaikan');
      } else {
        alert('Gagal menyimpan: ' + response.message);
      }
    } catch (error) {
      console.error('Error save penyelesaian:', error);
      alert('Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  const handleSetEskalasi = async (e) => {
    e.stopPropagation();
    if (!window.confirm('Ubah status antrian ini menjadi Eskalasi?')) return;

    setLoading(true);
    try {
      const response = await setEskalasi(antrian.id_antrian, user?.id);
      if (response.success) {
        if (onUpdate) onUpdate();
        alert('Status antrian berhasil diubah menjadi Eskalasi');
      } else {
        alert('Gagal mengubah status: ' + response.message);
      }
    } catch (error) {
      console.error('Error set eskalasi:', error);
      alert('Terjadi kesalahan saat mengubah status');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNoteEskalasi = async (e) => {
    e.stopPropagation();
    if (!noteEskalasi.trim()) {
      alert('Note eskalasi tidak boleh kosong');
      return;
    }

    setLoading(true);
    try {
      const response = await updateNoteEskalasi(antrian.id_antrian, noteEskalasi, user?.id);
      if (response.success) {
        setShowNoteEskalasiForm(false);
        if (onUpdate) onUpdate();
        alert('Note eskalasi berhasil disimpan');
      } else {
        alert('Gagal menyimpan: ' + response.message);
      }
    } catch (error) {
      console.error('Error save note eskalasi:', error);
      alert('Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`bg-white/90 backdrop-blur-sm rounded-2xl border-2 ${getStatusColor(antrian.status)} p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg`}
    >
      <div 
        className="cursor-pointer"
        onClick={onClick}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                {antrian.nomor_antrian}
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-md ${getStatusBadge(antrian.status)}`}>
                {antrian.status}
              </span>
            </div>
            <p className="text-base font-semibold text-slate-700 mb-1">{antrian.nama_mahasiswa}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            {antrian.nim && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">NIM:</span>
                <span className="text-sm font-medium text-slate-700">{antrian.nim}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Layanan:</span>
              <span className="text-sm font-medium text-slate-700">{antrian.jenis_layanan}</span>
            </div>
            {antrian.detail_layanan && (
              <div className="mt-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Detail:</span>
                <p className="text-sm text-slate-600 italic mt-1">{antrian.detail_layanan}</p>
              </div>
            )}
            {antrian.status_perwakilan && antrian.nama_perwakili && (
              <div className="mt-2 px-3 py-1.5 bg-orange-100 rounded-lg border border-orange-200">
                <span className="text-xs font-semibold text-orange-700">Diwakilkan: {antrian.nama_perwakili}</span>
              </div>
            )}
          </div>
        </div>

        {antrian.proses_layanan && (
          <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50 shadow-sm">
            <p className="text-xs font-bold text-blue-800 uppercase tracking-wide mb-2">Proses Layanan</p>
            <p className="text-sm text-blue-700 leading-relaxed">{antrian.proses_layanan}</p>
          </div>
        )}

        {antrian.penyelesaian && (
          <div className="mt-3 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200/50 shadow-sm">
            <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide mb-2">Penyelesaian</p>
            <p className="text-sm text-emerald-700 leading-relaxed">{antrian.penyelesaian}</p>
          </div>
        )}

        {antrian.note_eskalasi && (
          <div className="mt-3 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200/50 shadow-sm">
            <p className="text-xs font-bold text-orange-800 uppercase tracking-wide mb-2 flex items-center gap-2">
              <span>📋</span>
              <span>Note Eskalasi</span>
            </p>
            <p className="text-sm text-orange-700 leading-relaxed">{antrian.note_eskalasi}</p>
          </div>
        )}
      </div>

      {showActions && antrian.status === 'Menunggu' && (
        <div className="mt-4 flex gap-3" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPanggil(antrian.id_antrian);
            }}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-3 rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            📞 Panggil
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDetail(antrian.id_antrian);
            }}
            className="flex-1 bg-white border-2 border-slate-300 text-slate-700 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            👁️ Detail
          </button>
        </div>
      )}

      {showActions && antrian.status !== 'Selesai' && antrian.status !== 'Batal' && (
        <div className="mt-3 space-y-2" onClick={(e) => e.stopPropagation()}>
          {/* Proses Layanan Section */}
          {!showProsesForm && !antrian.proses_layanan && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowProsesForm(true);
                setShowPenyelesaianForm(false);
              }}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <span>📝</span>
              <span>Isi Proses Layanan</span>
            </button>
          )}

          {showProsesForm && (
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200/50 rounded-2xl p-5 space-y-3 shadow-lg">
              <label className="block text-sm font-bold text-indigo-800 uppercase tracking-wide">
                Proses Layanan
              </label>
              <textarea
                value={prosesLayanan}
                onChange={(e) => setProsesLayanan(e.target.value)}
                placeholder="Tuliskan proses layanan yang dilakukan..."
                rows="4"
                className="w-full px-4 py-3 bg-white border-2 border-indigo-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none resize-none shadow-sm transition-all duration-200"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveProses}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-2.5 px-4 rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? 'Menyimpan...' : 'Simpan'}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProsesForm(false);
                    setProsesLayanan(antrian.proses_layanan || '');
                  }}
                  disabled={loading}
                  className="px-4 py-2.5 bg-white border-2 border-slate-300 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {antrian.proses_layanan && !showProsesForm && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowProsesForm(true);
                setProsesLayanan(antrian.proses_layanan);
                setShowPenyelesaianForm(false);
              }}
              className="w-full bg-indigo-50 border-2 border-indigo-200 text-indigo-700 py-3 px-4 rounded-xl text-sm font-semibold hover:bg-indigo-100 hover:border-indigo-300 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>✏️</span>
              <span>Edit Proses Layanan</span>
            </button>
          )}

          {/* Penyelesaian Section */}
          {!showPenyelesaianForm && !antrian.penyelesaian && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowPenyelesaianForm(true);
                setShowProsesForm(false);
              }}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-3 px-4 rounded-xl text-sm font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <span>✅</span>
              <span>Isi Penyelesaian & Selesaikan</span>
            </button>
          )}

          {showPenyelesaianForm && (
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200/50 rounded-2xl p-5 space-y-3 shadow-lg">
              <label className="block text-sm font-bold text-emerald-800 uppercase tracking-wide">
                Penyelesaian
              </label>
              <textarea
                value={penyelesaian}
                onChange={(e) => setPenyelesaian(e.target.value)}
                placeholder="Tuliskan penyelesaian atau hasil layanan..."
                rows="4"
                className="w-full px-4 py-3 bg-white border-2 border-emerald-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none resize-none shadow-sm transition-all duration-200"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSavePenyelesaian}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-2.5 px-4 rounded-xl text-sm font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? 'Menyimpan...' : 'Simpan & Selesaikan'}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowPenyelesaianForm(false);
                    setPenyelesaian(antrian.penyelesaian || '');
                  }}
                  disabled={loading}
                  className="px-4 py-2.5 bg-white border-2 border-slate-300 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {antrian.penyelesaian && !showPenyelesaianForm && antrian.status !== 'Selesai' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowPenyelesaianForm(true);
                setPenyelesaian(antrian.penyelesaian);
                setShowProsesForm(false);
              }}
              className="w-full bg-emerald-50 border-2 border-emerald-200 text-emerald-700 py-3 px-4 rounded-xl text-sm font-semibold hover:bg-emerald-100 hover:border-emerald-300 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>✏️</span>
              <span>Edit Penyelesaian</span>
            </button>
          )}

          {/* Admin: Set Status Eskalasi - Muncul untuk semua status kecuali Eskalasi, Selesai, dan Batal */}
          {user && user.role === 'admin' && antrian.status !== 'Eskalasi' && antrian.status !== 'Selesai' && antrian.status !== 'Batal' && (
            <button
              onClick={handleSetEskalasi}
              disabled={loading}
              className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              <span>⚠️</span>
              <span>Set Status Eskalasi</span>
            </button>
          )}

          {/* Petugas: Note Eskalasi (hanya untuk status Eskalasi) */}
          {antrian.status === 'Eskalasi' && (
            <>
              {!showNoteEskalasiForm && !antrian.note_eskalasi && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowNoteEskalasiForm(true);
                    setShowProsesForm(false);
                    setShowPenyelesaianForm(false);
                  }}
                  className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                >
                  <span>📝</span>
                  <span>Tambah Note Eskalasi</span>
                </button>
              )}

              {showNoteEskalasiForm && (
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200/50 rounded-2xl p-5 space-y-3 shadow-lg">
                  <label className="block text-sm font-bold text-orange-800 uppercase tracking-wide">
                    Note Eskalasi
                  </label>
                  <textarea
                    value={noteEskalasi}
                    onChange={(e) => setNoteEskalasi(e.target.value)}
                    placeholder="Tuliskan note atau komentar mengenai kasus yang di eskalasi..."
                    rows="4"
                    className="w-full px-4 py-3 bg-white border-2 border-orange-300 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none resize-none shadow-sm transition-all duration-200"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveNoteEskalasi}
                      disabled={loading}
                      className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowNoteEskalasiForm(false);
                        setNoteEskalasi(antrian.note_eskalasi || '');
                      }}
                      disabled={loading}
                      className="px-4 py-2.5 bg-white border-2 border-slate-300 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              {antrian.note_eskalasi && !showNoteEskalasiForm && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowNoteEskalasiForm(true);
                    setNoteEskalasi(antrian.note_eskalasi);
                    setShowProsesForm(false);
                    setShowPenyelesaianForm(false);
                  }}
                  className="w-full bg-orange-50 border-2 border-orange-200 text-orange-700 py-3 px-4 rounded-xl text-sm font-semibold hover:bg-orange-100 hover:border-orange-300 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <span>✏️</span>
                  <span>Edit Note Eskalasi</span>
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default QueueCard;

