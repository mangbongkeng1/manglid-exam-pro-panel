import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import DashboardOverview from './DashboardOverview';
import DataSiswa from './DataSiswa';
import BankSoal from './BankSoal';
import LiveMonitor from './LiveMonitor';
import NilaiSiswa from './NilaiSiswa';

const AdminDashboard = ({ adminUser, setAdminUser }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('adminUser');
    navigate('/admin-login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} onLogout={handleLogout} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            {activeMenu === 'dashboard' && 'Dashboard'}
            {activeMenu === 'siswa' && 'Data Siswa'}
            {activeMenu === 'soal' && 'Bank Soal'}
            {activeMenu === 'monitor' && 'Live Monitor'}
            {activeMenu === 'nilai' && 'Nilai Siswa'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Selamat datang, <strong>{adminUser?.nama}</strong>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {activeMenu === 'dashboard' && <DashboardOverview />}
          {activeMenu === 'siswa' && <DataSiswa />}
          {activeMenu === 'soal' && <BankSoal />}
          {activeMenu === 'monitor' && <LiveMonitor />}
          {activeMenu === 'nilai' && <NilaiSiswa />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;