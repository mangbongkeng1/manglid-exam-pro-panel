import React, { useState } from 'react';
import { useFirestoreCollection, useFirestoreCrud } from '../../hooks/useFirestore';
import { Trash2, Edit2, Plus } from 'lucide-react';

const DataSiswa = () => {
  const { data: users, loading } = useFirestoreCollection('users');
  const { deleteDocument, updateDocument, addDocument, batchWrite } = useFirestoreCrud();

  // Filter hanya siswa (role: siswa atau kosong)
  const siswaList = users.filter((u) => (u.role || 'siswa') === 'siswa');

  // State untuk modal form
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    nama: '',
    kelas: '',
    password: '',
  });
  const [uploading, setUploading] = useState(false);

  // Modal untuk tambah/edit siswa
  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ username: '', nama: '', kelas: '', password: '' });
    setShowModal(true);
  };

  const handleEditClick = (siswa) => {
    setEditingId(siswa.id);
    setFormData({
      username: siswa.username,
      nama: siswa.nama,
      kelas: siswa.kelas,
      password: siswa.password,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.username || !formData.nama || !formData.kelas || !formData.password) {
      alert('Semua field harus diisi');
      return;
    }

    try {
      if (editingId) {
        // Update
        await updateDocument('users', editingId, {
          username: String(formData.username),
          nama: formData.nama,
          kelas: String(formData.kelas),
          password: formData.password,
          role: 'siswa',
        });
        alert('Siswa berhasil diperbarui');
      } else {
        // Add
        await addDocument('users', {
          username: String(formData.username),
          nama: formData.nama,
          kelas: String(formData.kelas),
          password: formData.password,
          role: 'siswa',
        });
        alert('Siswa berhasil ditambahkan');
      }
      setShowModal(false);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus siswa ini?')) {
      try {
        await deleteDocument('users', id);
        alert('Siswa berhasil dihapus');
      } catch (err) {
        alert('Error: ' + err.message);
      }
    }
  };

  const handleResetPassword = async (id, nama) => {
    const newPassword = prompt(`Masukkan password baru untuk ${nama}:`);
    if (newPassword && newPassword.trim()) {
      try {
        await updateDocument('users', id, { password: newPassword });
        alert('Password berhasil direset');
      } catch (err) {
        alert('Error: ' + err.message);
      }
    }
  };

  // Bulk upload
  const handleBulkUpload = async () => {
    const csvText = prompt(
      'Masukkan data siswa (format: username,nama,kelas,password)\nSatu siswa per baris:'
    );
    if (!csvText) return;

    setUploading(true);
    try {
      const lines = csvText.split('\n');
      const operations = [];

      lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) return; // Skip baris kosong

        const [username, nama, kelas, password] = trimmed.split(',').map((s) => s.trim());
        if (username && nama && kelas && password) {
          operations.push({
            type: 'set',
            collectionName: 'users',
            docId: `${Date.now()}_${Math.random()}`,
            data: {
              username: String(username),
              nama,
              kelas: String(kelas),
              password,
              role: 'siswa',
            },
          });
        }
      });

      if (operations.length === 0) {
        alert('Tidak ada data valid untuk diupload');
        setUploading(false);
        return;
      }

      await batchWrite(operations);
      alert(`${operations.length} siswa berhasil diupload`);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setUploading(false);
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
          Tambah Siswa
        </button>
        <button
          onClick={handleBulkUpload}
          disabled={uploading}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:bg-gray-400"
        >
          {uploading ? 'Uploading...' : 'Bulk Upload'}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {siswaList.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Tidak ada data siswa</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Username</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Nama</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Kelas</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {siswaList.map((siswa, idx) => (
                <tr key={siswa.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">{siswa.username}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">{siswa.nama}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">{siswa.kelas}</td>
                  <td className="px-6 py-3 text-sm flex gap-2">
                    <button
                      onClick={() => handleEditClick(siswa)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded text-xs hover:bg-yellow-600 transition"
                    >
                      <Edit2 size={16} className="inline mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleResetPassword(siswa.id, siswa.nama)}
                      className="px-3 py-1 bg-orange-500 text-white rounded text-xs hover:bg-orange-600 transition"
                    >
                      Reset PW
                    </button>
                    <button
                      onClick={() => handleDelete(siswa.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition"
                    >
                      <Trash2 size={16} className="inline mr-1" />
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Edit Siswa' : 'Tambah Siswa'}
            </h2>
            <input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Nama Lengkap"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Kelas"
              value={formData.kelas}
              onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-3 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 border rounded mb-4 focus:outline-none focus:border-blue-500"
            />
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

export default DataSiswa;