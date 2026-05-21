import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';

const Login = ({ setUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validasi input
      if (!username.trim() || !password.trim()) {
        setError('Username dan password harus diisi');
        setLoading(false);
        return;
      }

      // Query ke Firestore collection 'users'
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('username', '==', String(username).trim()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError('Username tidak ditemukan');
        setLoading(false);
        return;
      }

      const userData = querySnapshot.docs[0].data();

      // Validasi password
      if (userData.password !== password) {
        setError('Password salah');
        setLoading(false);
        return;
      }

      // Set role default jika kosong
      const role = userData.role || 'siswa';

      // Jangan izinkan akun admin login melalui halaman biasa
      if (role === 'admin') {
        setError('Admin tidak bisa login melalui portal ini');
        setLoading(false);
        return;
      }

      // Set user ke state
      const userObj = {
        username: String(userData.username),
        nama: userData.nama,
        kelas: String(userData.kelas),
        role,
        docId: querySnapshot.docs[0].id,
      };

      setUser(userObj);
      localStorage.setItem('user', JSON.stringify(userObj));

      // Redirect ke halaman ujian siswa
      navigate('/exam');
    } catch (err) {
      setError('Terjadi kesalahan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Manglid Exam
        </h1>
        <p className="text-center text-gray-600 text-sm mb-6">Pro Panel - Ujian Terpercaya</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              placeholder="Masukkan username"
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
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Demo: username: <span className="font-mono">siswa1</span>, password: <span className="font-mono">123456</span>
        </p>
      </div>
    </div>
  );
};

export default Login;