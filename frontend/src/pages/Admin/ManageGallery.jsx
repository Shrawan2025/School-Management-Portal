import React, { useState, useEffect, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ManageGallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  // Gallery form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    fetchGalleryItems();
  }, [user, navigate]);

  const fetchGalleryItems = async () => {
    try {
      const { data } = await api.get('/gallery');
      setGalleryItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && !imageFile) {
      alert('Please select an image to upload.');
      return;
    }

    setUploading(true);
    try {
      let imageUrl = undefined;
      
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);

        const uploadRes = await api.post('/upload', uploadData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        imageUrl = uploadRes.data.imageUrl;
      }

      if (editingId) {
        await api.put(`/gallery/${editingId}`, { ...formData, imageUrl });
      } else {
        await api.post('/gallery', { ...formData, imageUrl });
      }
      
      resetForm();
      fetchGalleryItems();
    } catch (error) {
      console.error(error);
      alert('Error saving gallery item.');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({ title: item.title, description: item.description || '' });
    setEditingId(item._id);
    setImageFile(null); // Clear any pending image upload
    setShowForm(true);
  };

  const resetForm = () => {
    setShowForm(false);
    setFormData({ title: '', description: '' });
    setImageFile(null);
    setEditingId(null);
  };

  const deleteGalleryItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        await api.delete(`/gallery/${id}`);
        fetchGalleryItems();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Manage Gallery</h1>
        <button onClick={() => showForm ? resetForm() : setShowForm(true)} className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition">
          {showForm ? 'Cancel' : 'Add Image'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 fade-in border border-gray-200">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Gallery Item' : 'Add New Image to Gallery'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Image Title</label>
                <input type="text" name="title" required value={formData.title} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Image File {editingId && <span className="text-gray-500 font-normal">(Leave empty to keep current image)</span>}
                </label>
                <input type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description (Optional)</label>
                <textarea name="description" rows="3" value={formData.description} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"></textarea>
              </div>
            </div>
            <button type="submit" disabled={uploading} className="bg-green-600 text-white px-4 py-2 mt-4 rounded shadow hover:bg-green-700 transition disabled:opacity-50">
              {uploading ? 'Uploading...' : (editingId ? 'Update Item' : 'Save Image')}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden rounded-lg mt-8">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {galleryItems.map((item) => (
              <div key={item._id} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition">
                <img src={item.imageUrl?.startsWith('/uploads') ? `http://localhost:3000${item.imageUrl}` : item.imageUrl} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 truncate">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  <p className="text-xs text-gray-400 mt-2">{new Date(item.uploadDate).toLocaleDateString()}</p>
                  <div className="flex space-x-3 mt-4">
                    <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-900 text-sm font-medium">Edit</button>
                    <button onClick={() => deleteGalleryItem(item._id)} className="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
                  </div>
                </div>
              </div>
            ))}
            {galleryItems.length === 0 && !showForm && (
              <div className="col-span-full py-8 text-center text-gray-500">No images found in the gallery.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageGallery;
