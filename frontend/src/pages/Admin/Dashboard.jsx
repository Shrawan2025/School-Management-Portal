import React, { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          to="/admin/notices"
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-shadow"
        >
          <h3 className="text-xl font-bold text-gray-700 mb-2">Manage Notices</h3>
          <p className="text-gray-500 text-sm">Post new notices and announcements.</p>
        </Link>

        <Link
          to="/admin/gallery"
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500 hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-shadow"
        >
          <h3 className="text-xl font-bold text-gray-700 mb-2">Manage Gallery</h3>
          <p className="text-gray-500 text-sm">Upload and manage gallery images.</p>
        </Link>

        <Link
          to="/admin/admissions"
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-shadow"
        >
          <h3 className="text-xl font-bold text-gray-700 mb-2">Manage Admissions</h3>
          <p className="text-gray-500 text-sm">View submitted admission inquiries.</p>
        </Link>

        <Link
          to="/admin/contacts"
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-shadow"
        >
          <h3 className="text-xl font-bold text-gray-700 mb-2">Manage Contacts</h3>
          <p className="text-gray-500 text-sm">View contact messages from visitors.</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;