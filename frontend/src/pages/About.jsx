import React from "react";
import { FaLightbulb, FaBullseye, FaStar } from "react-icons/fa";
import logo from "../assets/images/logo.jpg";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 fade-in">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-primary mb-4">
          Little Heaven English Academy
        </h1>
        <div className="w-28 h-1 bg-linear-to-r from-primary to-accent mx-auto rounded-full"></div>
      </div>

      {/* History & Highlight */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our History</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Founded in 2064 BS, Little Heaven English Academy has grown from a
            small school into a vibrant center of learning, nurturing over 1,500
            students today.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            With a strong commitment to academic excellence and the holistic
            development of every child, we strive to inspire curiosity,
            creativity, and lifelong learning in all our students.
          </p>
        </div>
        <div className="bg-linear-to-r from-blue-100 to-blue-200 rounded-xl p-8 shadow-lg flex items-center justify-center min-h-50">
          <div className="flex flex-col items-center text-center">
            <img
              src={logo}
              alt="Little Heaven Logo"
              className="w-20 h-20 mb-4 animate-bounce" // Adjust size and add animation if desired
            />
            <span className="text-primary font-bold text-2xl uppercase tracking-widest shadow-sm px-6 py-3 bg-white rounded-lg hover:scale-105 transition-transform duration-300">
              Excellence in Education
            </span>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-secondary hover:scale-105 transform transition duration-300">
          <div className="flex items-center mb-4">
            <FaLightbulb className="text-secondary text-3xl mr-3" />
            <h3 className="text-2xl font-bold text-secondary">Our Vision</h3>
          </div>
          <p className="text-gray-700">
            To be a globally recognized institution that nurtures lifelong
            learners, innovative thinkers, and responsible global citizens.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-accent hover:scale-105 transform transition duration-300">
          <div className="flex items-center mb-4">
            <FaBullseye className="text-accent text-3xl mr-3" />
            <h3 className="text-2xl font-bold text-accent">Our Mission</h3>
          </div>
          <p className="text-gray-700">
            To provide a stimulating learning environment with a technological
            orientation that maximizes individual potential and ensures students
            are well-equipped to meet the challenges of education, work, and
            life.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
