import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import AdminLogin from './components/Auth/AdminLogin';
import AdminDashboard from './components/Admin/AdminDashboard';
import ExamPage from './components/Exam/ExamPage';

function App() {
  const [user, setUser] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user dari localStorage
    const storedUser = localStorage.getItem('user');
    const storedAdmin = localStorage.getItem('adminUser');

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Error parsing user:', err);
        localStorage.removeItem('user');
      }
    }

    if (storedAdmin) {
      try {
        setAdminUser(JSON.parse(storedAdmin));
      } catch (err) {
        console.error('Error parsing admin:', err);
        localStorage.removeItem('adminUser');
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="mb-4">
            <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-700 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route
          path="/admin-login"
          element={adminUser ? <Navigate to="/admin/dashboard" /> : <AdminLogin setAdminUser={setAdminUser} />}
        />
        <Route
          path="/admin/dashboard"
          element={adminUser ? <AdminDashboard adminUser={adminUser} setAdminUser={setAdminUser} /> : <Navigate to="/admin-login" />}
        />

        {/* Student Routes */}
        <Route
          path="/login"
          element={user ? <Navigate to="/exam" /> : <Login setUser={setUser} />}
        />
        <Route
          path="/exam"
          element={user ? <ExamPage user={user} setUser={setUser} /> : <Navigate to="/login" />}
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;