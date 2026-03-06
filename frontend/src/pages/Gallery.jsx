import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const { data } = await api.get('/gallery');
        setImages(data);
      } catch (error) {
        console.error('Error fetching gallery', error);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  // Fallback placeholders
  const placeholders = [
    { _id: 1, title: 'Annual Sports Day', description: 'Students participating in sprint.', imageUrl: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&q=80&w=800' },
    { _id: 2, title: 'Science Exhibition', description: 'Innovation at its peak.', imageUrl: 'https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&q=80&w=800' },
    { _id: 3, title: 'Graduation Ceremony', description: 'Class of 2025!', imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800' },
    { _id: 4, title: 'Art Workshop', description: 'Creative expressions.', imageUrl: 'https://images.unsplash.com/photo-1460518451285-87b6afb0142b?auto=format&fit=crop&q=80&w=800' },
    { _id: 5, title: 'Library Setup', description: 'A quiet place to learn.', imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800' },
    { _id: 6, title: 'Computer Lab', description: 'Modern technology integration.', imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800' }
  ];

  const displayImages = images.length > 0 ? images : placeholders;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-3">Photo Gallery</h1>
        <p className="text-gray-600 text-lg sm:text-xl">Glimpses of life at Little Heaven English Academy</p>
        <div className="w-24 h-1 bg-accent rounded-full mx-auto mt-4 shadow-md"></div>
      </div>

      {loading ? (
        <div className="text-center text-xl text-gray-500 py-10 animate-pulse">Loading gallery...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {displayImages.map((img) => (
            <div 
              key={img._id} 
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 group cursor-pointer"
            >
              <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden rounded-t-xl">
                <img 
                  src={img.imageUrl?.startsWith('/uploads') ? `http://localhost:3000${img.imageUrl}` : img.imageUrl} 
                  alt={img.title} 
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4">
                    <h3 className="text-white font-bold text-lg sm:text-xl">{img.title}</h3>
                    <p className="text-gray-200 text-sm sm:text-base">{img.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;