import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiCalendar, FiAlertCircle, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const { data } = await api.get('/notices');
      // Show only top 5 recent notices
      setNotices(data.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch notices:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative transition-colors duration-300">
      <div className="absolute top-0 left-0 w-2 h-full bg-linear-to-b from-primary to-secondary"></div>
      
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
            <span className="bg-primary/10 text-primary p-2 rounded-lg transition-colors">
              <FiAlertCircle className="w-6 h-6" />
            </span>
            Notice Board
          </h2>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl"></div>
            ))}
          </div>
        ) : notices.length > 0 ? (
          <div className="space-y-4">
            {notices.map((notice) => (
              <div 
                key={notice._id} 
                className={`group relative p-5 rounded-xl border transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${
                  notice.isImportant 
                    ? 'border-red-200  bg-red-50/50 ' 
                    : 'border-gray-100  bg-gray-50/50  hover:bg-white  hover:border-primary/30 '
                }`}
              >
                {notice.isImportant && (
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm animate-pulse">
                    Important
                  </div>
                )}
                
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className={`flex flex-col items-center justify-center min-w-17.5 p-2 rounded-lg transition-colors ${
                    notice.isImportant ? 'bg-red-100  text-red-600 ' : 'bg-primary/10  text-primary '
                  }`}>
                    <span className="text-xl font-bold leading-none">
                      {new Date(notice.date).getDate()}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider mt-1">
                      {new Date(notice.date).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`text-lg font-bold mb-2 ${notice.isImportant ? 'text-red-700 ' : 'text-gray-800  group-hover:text-primary  transition-colors'}`}>
                      {notice.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 md:line-clamp-3 leading-relaxed transition-colors">
                      {notice.content}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 font-medium transition-colors">
                      <span className="flex items-center gap-1.5">
                        <FiCalendar className="w-3.5 h-3.5" />
                        {new Date(notice.date).getFullYear()}
                      </span>
                      {notice.author && (
                         <span className="flex items-center gap-1.5">
                           By {notice.author}
                         </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <FiAlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No recent notices available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticeBoard;
