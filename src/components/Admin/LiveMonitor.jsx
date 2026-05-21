import React, { useState } from 'react';
import { useFirestoreCollection } from '../../hooks/useFirestore';

const LiveMonitor = () => {
  const { data: tracker, loading } = useFirestoreCollection('tracker');
  const [filterKelas, setFilterKelas] = useState('');

  // Get unique kelas
  const kelasList = [...new Set(tracker.map((t) => t.kelas))].filter(Boolean);

  // Filter tracker
  const filteredTracker = tracker.filter((t) => {
    if (filterKelas && t.kelas !== filterKelas) return false;
    return true;
  });

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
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
      </div>

      {/* Real-time Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {filteredTracker.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            Tidak ada siswa yang sedang mengerjakan ujian
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">No</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Nama</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Nomor Soal</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Waktu Mengerjakan</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTracker.map((item, idx) => (
                <tr key={`${item.username}-${idx}`} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{idx + 1}</td>
                  <td className="px-4 py-3 font-semibold">{item.nama}</td>
                  <td className="px-4 py-3">{item.kelas}</td>
                  <td className="px-4 py-3 text-center bg-blue-50 font-bold">
                    {item.nomorSoal}
                  </td>
                  <td className="px-4 py-3">{formatTime(item.waktu || 0)}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-3 py-1 bg-green-200 text-green-800 rounded-full text-xs font-semibold">
                      Aktif
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Info */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Catatan:</strong> Data ini diperbarui secara realtime setiap kali siswa
          mengubah halaman soal. Siswa yang selesai akan hilang dari daftar.
        </p>
      </div>
    </div>
  );
};

export default LiveMonitor;