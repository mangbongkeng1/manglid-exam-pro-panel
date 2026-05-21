import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';

const AdminLogin = ({ setAdminUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!username.trim() || !password.trim()) {
        setError('Username dan password harus diisi');
        setLoading(false);
        return;
      }

      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('username', '==', String(username).trim()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError('Username tidak ditemukan');
        setLoading(false);
        return;
      }

      const userData = querySnapshot.docs[0].data();

      if (userData.password !== password) {
        setError('Password salah');
        setLoading(false);
        return;
      }

      // Hanya admin yang bisa login
      if ((userData.role || 'siswa') !== 'admin') {
        setError('Akses ditolak. Hanya admin yang dapat masuk.');
        setLoading(false);
        return;
      }

      const adminObj = {
        username: String(userData.username),
        nama: userData.nama,
        role: 'admin',
        docId: querySnapshot.docs[0].id,
      };

      setAdminUser(adminObj);
      localStorage.setItem('adminUser', JSON.stringify(adminObj));
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Terjadi kesalahan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 to-black">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Manglid Exam
        </h1>
        <p className="text-center text-gray-600 text-sm mb-6">Admin Panel</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleAdminLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Username Admin</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="Masukkan username admin"
              disabled={loading}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="Masukkan password"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-800 text-white font-semibold py-2 rounded hover:bg-gray-900 transition disabled:bg-gray-400"
          >
            {loading ? 'Memproses...' : 'Login Admin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;