import NoticeBoard from '../components/NoticeBoard';

const Notices = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
             School <span className="text-primary bg-clip-text bg-linear-to-r from-primary to-secondary">Notices</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest announcements, events, and important information from Little Heaven English Academy.
          </p>
        </div>
        
        <div className="fade-in" style={{animationDelay: '0.2s'}}>
          <NoticeBoard />
        </div>
      </div>
    </div>
  );
};

export default Notices;
