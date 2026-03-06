import React, { useState, useEffect, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ManageContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    fetchContacts();
  }, [user, navigate]);

  const fetchContacts = async () => {
    try {
      const { data } = await api.get('/contacts');
      setContacts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // const handleEdit = (contact) => {
  //   setFormData({
  //     name: contact.name,
  //     email: contact.email,
  //     subject: contact.subject,
  //     message: contact.message
  //   });
  //   setEditingId(contact._id);
  //   setShowForm(true);
  // };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId) return;

    try {
      await api.put(`/contacts/${editingId}`, formData);
      resetForm();
      fetchContacts();
    } catch (error) {
      console.error('Error updating contact:', error);
      alert('Failed to update contact message.');
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact message?')) {
      try {
        await api.delete(`/contacts/${id}`);
        setContacts(contacts.filter((contact) => contact._id !== id));
      } catch (error) {
        console.error('Error deleting contact:', error);
        alert('Failed to delete contact message.');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Manage Contact Messages</h1>
        {showForm && (
           <button onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded shadow hover:bg-gray-600 transition">
             Cancel Edit
           </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 fade-in border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Edit Contact Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <input type="text" name="subject" required value={formData.subject} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" rows="4" required value={formData.message} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"></textarea>
              </div>
            </div>
            <button type="submit" className="bg-green-600 text-white px-4 py-2 mt-4 rounded shadow hover:bg-green-700 transition">
              Update Message
            </button>
          </form>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden rounded-lg">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading messages...</div>
        ) : contacts.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No contact messages found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {contacts.map((contact) => (
              <div key={contact._id} className="bg-gray-50 rounded-lg border border-gray-200 shadow-sm p-6 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{contact.name}</h3>
                    <p className="text-sm text-gray-500">{contact.email}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-gray-400">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      {/* <button
                        onClick={() => handleEdit(contact)}
                        className="text-xs text-blue-600 hover:text-blue-800 focus:outline-none"
                        title="Edit Message"
                      >
                        Edit
                      </button> */}
                      <button
                        onClick={() => handleDelete(contact._id)}
                        className="text-xs text-red-600 hover:text-red-800 focus:outline-none"
                        title="Delete Message"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-semibold text-primary bg-blue-100 rounded-md">
                    {contact.subject}
                  </span>
                </div>
                <p className="text-gray-700 text-sm mt-3 whitespace-pre-wrap">
                  {contact.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageContacts;
