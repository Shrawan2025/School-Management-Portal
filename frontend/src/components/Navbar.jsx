import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// Added specific icons for all nav items and actions
import { 
  FiMenu, 
  FiX, 
  FiHome, 
  FiInfo, 
  FiBookOpen, 
  FiImage, 
  FiPhone, 
  FiLogOut, 
  FiLogIn, 
  FiShield, 
  FiUser,
  FiChevronDown,
  FiUserPlus,
  FiBell
} from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation(); // Used to highlight the active menu item
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Added icon property to the navLinks array
  const allNavLinks = [
    { title: 'Home', path: '/', icon: <FiHome className="w-4 h-4 mr-2" /> },
    { title: 'About', path: '/about', icon: <FiInfo className="w-4 h-4 mr-2" /> },
    { title: 'Admission', path: '/admission', icon: <FiBookOpen className="w-4 h-4 mr-2" /> },
    { title: 'Notices', path: '/notices', icon: <FiBell className="w-4 h-4 mr-2" /> },
    { title: 'Gallery', path: '/gallery', icon: <FiImage className="w-4 h-4 mr-2" /> },
    { title: 'Contact', path: '/contact', icon: <FiPhone className="w-4 h-4 mr-2" /> },
  ];

  const isAdminRoute = location.pathname.startsWith('/admin');

  const navLinks = isAdminRoute 
    ? [] // Hide all regular navigation links on the dashboard
    : allNavLinks;

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="src/assets/images/logo.jpg" 
                alt="Little Heaven English School Logo" 
                className="h-12 w-12 object-contain rounded-full shadow-sm group-hover:scale-105 transition-transform duration-300" 
              />
              <span className="text-xl font-bold text-primary tracking-tight hidden sm:block">
                Little Heaven
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center space-x-2">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={index} 
                  to={link.path} 
                  className={`flex items-center px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary/10 text-primary  ' 
                      : 'text-gray-600  hover:bg-gray-50  hover:text-primary '
                  }`}
                >
                  {link.icon}
                  {link.title}
                </Link>
              );
            })}

            {/* User Actions (Desktop) */}
            <div className="flex items-center ml-4 pl-4 border-l border-gray-200 gap-3">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <>
                      {isAdminRoute ? (
                          <Link 
                            to="/admin/dashboard" 
                            className="flex items-center text-sm bg-gray-800 text-white hover:bg-gray-900 px-4 py-2 rounded-full font-semibold transition-colors duration-300 shadow-sm"
                          >
                            <FiShield className="mr-2" /> Dashboard
                          </Link>
                      ) : (
                          <>
                            {/* <Link 
                              to="/register" 
                              className="flex items-center text-sm bg-primary/10 text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-full font-semibold transition-colors duration-300"
                            >
                              <FiUserPlus className="mr-2" /> Register Admin
                            </Link> */}
                            <Link 
                              to="/admin/dashboard" 
                              className="flex items-center text-sm bg-gray-800 text-white hover:bg-gray-900 px-4 py-2 rounded-full font-semibold transition-colors duration-300 shadow-sm"
                            >
                              <FiShield className="mr-2" /> Dashboard
                            </Link>
                          </>
                      )}
                    </>
                  )}
                  <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                    <FiUser className="text-gray-500" />
                    <span className="text-sm font-semibold text-gray-700">{user.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="flex items-center text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-md font-medium transition-all duration-300"
                    aria-label="Logout"
                  >
                    <FiLogOut className="w-5 h-5 mr-1" /> Logout
                  </button>
                </>
              ) : (
                <>
                <Link 
                  to="/login" 
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-primary transition-colors duration-300 bg-gray-50 hover:bg-primary/10 px-4 py-2 rounded-full border border-gray-100"
                >
                  <FiLogIn className="mr-2" /> Admin Login
                </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary transition-colors"
              aria-expanded="false"
            >
              {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 border-t border-gray-100 ' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white px-4 pt-2 pb-6 space-y-1 shadow-inner">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={index} 
                to={link.path} 
                className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span className={`${isActive ? 'text-primary' : 'text-gray-400'} mr-3`}>
                  {link.icon}
                </span>
                {link.title}
              </Link>
            );
          })}

          {/* User Actions (Mobile) */}
          <div className="pt-4 mt-2 border-t border-gray-100">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <FiUser className="text-primary" />
                  </div>
                  <span className="text-base font-medium text-gray-800">{user.name}</span>
                </div>
                
                {user.role === 'admin' && (
                  <>
                      {isAdminRoute ? (
                          <Link 
                            to="/admin/dashboard" 
                            onClick={() => setIsOpen(false)} 
                            className="flex items-center justify-center w-full px-4 py-2.5 text-base font-medium text-white bg-gray-800 hover:bg-gray-900 rounded-lg shadow-sm"
                          >
                            <FiShield className="mr-2" /> Dashboard
                          </Link>
                      ) : (
                        <>
                          <Link 
                            to="/register" 
                            onClick={() => setIsOpen(false)} 
                            className="flex items-center justify-center w-full px-4 py-2.5 text-base font-medium text-primary bg-primary/10 rounded-lg"
                          >
                            <FiUserPlus className="mr-2" /> Register Admin
                          </Link>
                          <Link 
                            to="/admin/dashboard" 
                            onClick={() => setIsOpen(false)} 
                            className="flex items-center justify-center w-full px-4 py-2.5 text-base font-medium text-white bg-gray-800 hover:bg-gray-900 rounded-lg shadow-sm"
                          >
                            <FiShield className="mr-2" /> Dashboard
                          </Link>
                        </>
                      )}
                  </>
                )}
                
                <button 
                  onClick={() => { handleLogout(); setIsOpen(false); }} 
                  className="flex items-center justify-center w-full px-4 py-2.5 text-base font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <FiLogOut className="mr-2" /> Logout
                </button>
              </div>
            ) : (
              <div className="space-y-3 mt-4">
                <Link 
                  to="/login" 
                  onClick={() => setIsOpen(false)} 
                  className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-primary bg-primary/10 rounded-lg shadow-sm"
                >
                  <FiLogIn className="mr-2" /> Admin Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;