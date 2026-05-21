import React, { useState } from 'react';
import { useFirestoreCollection } from '../../hooks/useFirestore';
import { Download } from 'lucide-react';

const NilaiSiswa = () => {
  const { data: hasil, loading } = useFirestoreCollection('hasil');
  const [filterKelas, setFilterKelas] = useState('');
  const [filterMapel, setFilterMapel] = useState('');

  // Get unique kelas dan mapel
  const kelasList = [...new Set(hasil.map((h) => h.kelas))].filter(Boolean);
  const mapelList = [...new Set(hasil.map((h) => h.mapel))].filter(Boolean);

  // Filter hasil
  const filteredHasil = hasil.filter((h) => {
    if (filterKelas && h.kelas !== filterKelas) return false;
    if (filterMapel && h.mapel !== filterMapel) return false;
    return true;
  });

  const downloadCSV = () => {
    if (filteredHasil.length === 0) {
      alert('Tidak ada data untuk didownload');
      return;
    }

    const headers = ['No', 'Nama', 'Kelas', 'Mata Pelajaran', 'Skor', 'Waktu (detik)'];
    const rows = filteredHasil.map((h, idx) => [
      idx + 1,
      h.nama,
      h.kelas,
      h.mapel,
      h.skor,
      h.waktu,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nilai_siswa_${Date.now()}.csv`;
    a.click();
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="p-6">
      {/* Filter & Download */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={filterKelas}
          onChange={(e) => setFilterKelas(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="">Semua Kelas</option>
          {kelasList.map((kelas) => (
            <option key={kelas} value={kelas}>
              {kelas}
            </option>
          ))}
        </select>
        <select
          value={filterMapel}
          onChange={(e) => setFilterMapel(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="">Semua Mata Pelajaran</option>
          {mapelList.map((mapel) => (
            <option key={mapel} value={mapel}>
              {mapel}
            </option>
          ))}
        </select>
        <button
          onClick={downloadCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          <Download size={20} />
          Download CSV
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {filteredHasil.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Tidak ada data nilai</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">No</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Nama</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Mata Pelajaran</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Skor</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Waktu (detik)</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Grade</th>
              </tr>
            </thead>
            <tbody>
              {filteredHasil.map((item, idx) => {
                // Calculate grade
                let grade = 'F';
                if (item.skor >= 90) grade = 'A';
                else if (item.skor >= 80) grade = 'B';
                else if (item.skor >= 70) grade = 'C';
                else if (item.skor >= 60) grade = 'D';

                const gradeColors = {
                  A: 'bg-green-200 text-green-800',
                  B: 'bg-blue-200 text-blue-800',
                  C: 'bg-yellow-200 text-yellow-800',
                  D: 'bg-orange-200 text-orange-800',
                  F: 'bg-red-200 text-red-800',
                };

                return (
                  <tr key={`${item.nama}-${idx}`} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{idx + 1}</td>
                    <td className="px-4 py-3 font-semibold">{item.nama}</td>
                    <td className="px-4 py-3">{item.kelas}</td>
                    <td className="px-4 py-3">{item.mapel}</td>
                    <td className="px-4 py-3 text-center font-bold">{item.skor}</td>
                    <td className="px-4 py-3 text-center">{item.waktu}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-3 py-1 rounded font-bold text-xs ${gradeColors[grade]}`}>
                        {grade}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Statistics */}
      {filteredHasil.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-gray-600 text-sm">Rata-rata Skor</p>
            <p className="text-2xl font-bold text-blue-600">
              {(filteredHasil.reduce((acc, h) => acc + h.skor, 0) / filteredHasil.length).toFixed(2)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-gray-600 text-sm">Skor Tertinggi</p>
            <p className="text-2xl font-bold text-green-600">
              {Math.max(...filteredHasil.map((h) => h.skor))}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-gray-600 text-sm">Skor Terendah</p>
            <p className="text-2xl font-bold text-red-600">
              {Math.min(...filteredHasil.map((h) => h.skor))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default NilaiSiswa;