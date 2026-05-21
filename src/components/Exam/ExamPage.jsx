import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ExamPage = ({ user, setUser }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Implementasi halaman ujian siswa akan ditambahkan kemudian
    setLoading(false);
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Halaman Ujian</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <p className="text-gray-600 mb-4">
          Selamat datang, <strong>{user?.nama}</strong> ({user?.kelas})
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded p-4">
          <p className="text-blue-800">
            💡 Halaman ujian siswa sedang dalam pengembangan. Fitur ini akan ditampilkan untuk menampilkan soal ujian.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExamPage;