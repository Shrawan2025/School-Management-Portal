import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Header = () => {
  return (
    <div className="bg-gray-700 text-white py-2 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
        
        {/* Contact Info */}
        <div className="flex space-x-6">
          <a
            href="tel:+977984420238"
            className="flex items-center gap-2 hover:text-white transition-colors duration-300"
          >
            <FaPhoneAlt className="text-blue-600" /> +977-9804501062
          </a>
          <a
            href="mailto:contact@littleheaven.edu.np"
            className="flex items-center gap-2 hover:text-white transition-colors duration-300"
          >
            <FaEnvelope className="text-blue-600" /> info@littleheaven.edu.np
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <a
            href="#"
            className="p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;