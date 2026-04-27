import { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  const [hovered, setHovered] = useState(null);

  const socialIcons = [
    {
      name: "facebook",
      color: "hover:bg-blue-600",
      icon: <FaFacebookF size={14} />,
    },
    {
      name: "twitter",
      color: "hover:bg-sky-500",
      icon: <FaTwitter size={14} />,
    },
    {
      name: "linkedin",
      color: "hover:bg-blue-700",
      icon: <FaLinkedinIn size={14} />,
    },
    {
      name: "youtube",
      color: "hover:bg-red-600",
      icon: <FaYoutube size={14} />,
    },
  ];

  return (
    <footer className="relative bg-gray-700 text-white overflow-hidden mt-16 border-t border-gray-200 transition-colors duration-300">
      {/* Animated Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10 animate-float"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div className="animate-fadeInUp">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300 text-white font-bold">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                LHEA School
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-white mb-6 transition-colors duration-300">
              Providing fun and happy learning for little learners, helping them
              grow and explore every day. We help children learn, play, and
              discover new things every day.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialIcons.map((social, index) => (
                <a
                  key={social.name}
                  href="#"
                  onMouseEnter={() => setHovered(social.name)}
                  onMouseLeave={() => setHovered(null)}
                  className={`group relative w-10 h-10 bg-gray-100 backdrop-blur-sm rounded-lg flex items-center justify-center text-gray-700 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 hover:text-white ${social.color} animate-fadeInUp`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md ${social.color.replace(
                      "hover:",
                      "",
                    )}`}
                  ></div>
                  <span className="relative z-10">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2 transition-colors duration-300">
              <span className="w-1 h-6 bg-linear-to-b from-blue-500 to-purple-600 rounded-full"></span>
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Admissions", href: "/admission" },
                { label: "Notices", href: "/notice" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
              ].map((item, index) => (
                <li
                  key={item.href}
                  className="group animate-fadeInUp"
                  style={{ animationDelay: `${0.2 + index * 0.05}s` }}
                >
                  <a
                    href={item.href}
                    className="text-sm text-white hover:text-orange-600 transition-all duration-300 flex items-center gap-2 group-hover:gap-3"
                  >
                    <span className="w-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-600 group-hover:w-4 transition-all duration-300"></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2 transition-colors duration-300">
              <span className="w-1 h-6 bg-linear-to-b from-blue-500 to-purple-600 rounded-full"></span>
              Contact Info
            </h3>

            <ul className="space-y-4 text-sm text-white transition-colors duration-300">
              <li className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-blue-400 mt-1" />
                <span className="group-hover:text-orange-600 cursor-pointer transition-colors duration-300">
                  Buddhanagar, Gulariya, Nepal
                </span>
              </li>

              <li className="flex items-center gap-3 group">
                <FaEnvelope className="text-blue-400" />
                <a
                  href="mailto:info@littleheaven.edu.np"
                  className="hover:text-orange-600 transition-colors duration-300"
                >
                  info@littleheaven.edu.np
                </a>
              </li>

              <li className="flex items-center gap-3 group">
                <FaPhoneAlt className="text-blue-400" />
                <a
                  href="tel:084420238"
                  className="hover:text-orange-600 transition-colors duration-300"
                >
                  084-420238
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative mt-16 pt-8 text-center">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

          <p className="text-sm text-white animate-fadeInUp transition-colors duration-300">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold transition-colors duration-300">
              Little Heaven English Academy
            </span>
            . All rights reserved.
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.05);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
