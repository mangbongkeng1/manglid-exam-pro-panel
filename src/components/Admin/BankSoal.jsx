import React, { useState } from 'react';
import { useFirestoreCollection, useFirestoreCrud } from '../../hooks/useFirestore';
import { Trash2, Edit2, Plus } from 'lucide-react';

const BankSoal = () => {
  const { data: soalList, loading } = useFirestoreCollection('soal');
  const { deleteDocument, updateDocument, addDocument } = useFirestoreCrud();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mapelFilter, setMapelFilter] = useState('');
  const [tipeFilter, setTipeFilter] = useState('');

  const [formData, setFormData] = useState({
    pertanyaan: '',
    a: '',
    b: '',
    c: '',
    d: '',
    kunci: '',
    tipe: 'pilgan',
    mapel: '',
  });

  // Get unique mapel dan tipe
  const mapelList = [...new Set(soalList.map((s) => s.mapel))].filter(Boolean);
  const tipeList = [...new Set(soalList.map((s) => s.tipe))].filter(Boolean);

  // Filter soal
  const filteredSoal = soalList.filter((s) => {
    if (mapelFilter && s.mapel !== mapelFilter) return false;
    if (tipeFilter && s.tipe !== tipeFilter) return false;
    return true;
  });

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({
      pertanyaan: '',
      a: '',
      b: '',
      c: '',
      d: '',
      kunci: '',
      tipe: 'pilgan',
      mapel: '',
    });
    setShowModal(true);
  };

  const handleEditClick = (soal) => {
    setEditingId(soal.id);
    setFormData({
      pertanyaan: soal.pertanyaan,
      a: soal.a,
      b: soal.b,
      c: soal.c,
      d: soal.d,
      kunci: soal.kunci || '',
      tipe: soal.tipe,
      mapel: soal.mapel,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (
      !formData.pertanyaan ||
      !formData.a ||
      !formData.b ||
      !formData.c ||
      !formData.d ||
      !formData.kunci ||
      !formData.mapel
    ) {
      alert('Semua field harus diisi');
      return;
    }

    try {
      const dataToSave = {
        ...formData,
        kunci: String(formData.kunci).toUpperCase(),
      };

      if (editingId) {
        await updateDocument('soal', editingId, dataToSave);
        alert('Soal berhasil diperbarui');
      } else {
        dataToSave.id = 'S' + Date.now();
        await addDocument('soal', dataToSave);
        alert('Soal berhasil ditambahkan');
      }
      setShowModal(false);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus soal ini?')) {
      try {
        await deleteDocument('soal', id);
        alert('Soal berhasil dihapus');
      } catch (err) {
        alert('Error: ' + err.message);
      }
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="p-6">
      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          <Plus size={20} />
          Tambah Soal
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        <select
          value={mapelFilter}
          onChange={(e) => setMapelFilter(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="">Semua Mata Pelajaran</option>
          {mapelList.map((mapel) => (
            <option key={mapel} value={mapel}>
              {mapel}
            </option>
          ))}
        </select>
        <select
          value={tipeFilter}
          onChange={(e) => setTipeFilter(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="">Semua Tipe</option>
          {tipeList.map((tipe) => (
            <option key={tipe} value={tipe}>
              {tipe}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {filteredSoal.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Tidak ada soal</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">No</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Pertanyaan</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Mata Pelajaran</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Kunci</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Tipe</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredSoal.map((soal, idx) => (
                <tr key={soal.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{idx + 1}</td>
                  <td className="px-4 py-3 truncate max-w-xs">{soal.pertanyaan}</td>
                  <td className="px-4 py-3">{soal.mapel}</td>
                  <td className="px-4 py-3 font-bold">{soal.kunci}</td>
                  <td className="px-4 py-3">{soal.tipe}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button
                      onClick={() => handleEditClick(soal)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded text-xs hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(soal.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Edit Soal' : 'Tambah Soal'}
            </h2>

            <input
              type="text"
              placeholder="Pertanyaan"
              value={formData.pertanyaan}
              onChange={(e) => setFormData({ ...formData, pertanyaan: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3 focus:outline-none focus:border-blue-500"
            />

            <div className="grid grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                placeholder="Opsi A"
                value={formData.a}
                onChange={(e) => setFormData({ ...formData, a: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Opsi B"
                value={formData.b}
                onChange={(e) => setFormData({ ...formData, b: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Opsi C"
                value={formData.c}
                onChange={(e) => setFormData({ ...formData, c: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Opsi D"
                value={formData.d}
                onChange={(e) => setFormData({ ...formData, d: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <select
                value={formData.kunci}
                onChange={(e) => setFormData({ ...formData, kunci: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              >
                <option value="">Pilih Kunci</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
              <select
                value={formData.tipe}
                onChange={(e) => setFormData({ ...formData, tipe: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              >
                <option value="pilgan">Pilihan Ganda</option>
                <option value="esai">Esai</option>
              </select>
              <input
                type="text"
                placeholder="Mata Pelajaran"
                value={formData.mapel}
                onChange={(e) => setFormData({ ...formData, mapel: e.target.value })}
                className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Simpan
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankSoal;