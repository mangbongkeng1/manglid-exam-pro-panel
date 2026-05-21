import React from 'react';
import { useFirestoreCollection } from '../../hooks/useFirestore';
import { Users, BookOpen, BarChart3 } from 'lucide-react';

const DashboardOverview = () => {
  const { data: users } = useFirestoreCollection('users');
  const { data: soal } = useFirestoreCollection('soal');
  const { data: hasil } = useFirestoreCollection('hasil');

  const siswaCount = users.filter((u) => (u.role || 'siswa') === 'siswa').length;

  const stats = [
    {
      title: 'Total Siswa',
      value: siswaCount,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Bank Soal',
      value: soal.length,
      icon: BookOpen,
      color: 'bg-green-500',
    },
    {
      title: 'Ujian Selesai',
      value: hasil.length,
      icon: BarChart3,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-lg shadow p-6 flex items-center gap-4"
            >
              <div className={`${stat.color} rounded-lg p-4 text-white`}>
                <Icon size={28} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Informasi Sistem</h2>
        <p className="text-gray-600 text-sm">
          Selamat datang di Manglid Exam Pro Panel. Gunakan menu sidebar untuk mengelola data siswa,
          bank soal, dan memantau hasil ujian secara real-time.
        </p>
      </div>
    </div>
  );
};

export default DashboardOverview;