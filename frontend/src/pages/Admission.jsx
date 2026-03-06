import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaChalkboardTeacher, FaCommentDots } from 'react-icons/fa';
import api from '../services/api';

const Admission = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    className: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/admissions', formData);
      setSubmitted(true);
      setFormData({ studentName: '', parentName: '', email: '', phone: '', className: '', message: '' });
    } catch (error) {
      console.error('Error submitting inquiry', error);
      alert('Failed to submit inquiry. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-primary mb-4">Admissions Fall 2026</h1>
        <p className="text-gray-600 text-lg">Join the LHEA family. Fill out the inquiry form below to get started.</p>
        <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 rounded-2xl text-center fade-in">
              <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
              <p>Your admission inquiry has been received. Our admissions team will contact you shortly.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-md"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Student Name */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Student's Full Name *</label>
                  <div className="relative">
                    <FaUser className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="studentName"
                      required
                      value={formData.studentName}
                      onChange={handleChange}
                      className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      placeholder="John Doe Junior"
                    />
                  </div>
                </div>

                {/* Parent Name */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parent/Guardian Name *</label>
                  <div className="relative">
                    <FaUser className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <div className="relative">
                    <FaEnvelope className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <div className="relative">
                    <FaPhone className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Class Selection */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Applying for Class/Grade *</label>
                <div className="relative">
                  <FaChalkboardTeacher className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                  <select
                    name="className"
                    required
                    value={formData.className}
                    onChange={handleChange}
                    className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition bg-white"
                  >
                    <option value="">Select a class...</option>
                    <option value="Pre-K">Nursery</option>
                    <option value="Kindergarten">Kindergarten</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 5">Grade 5</option>
                    <option value="Grade 9">Grade 9</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Message / Questions</label>
                <div className="relative">
                  <FaCommentDots className="absolute top-2 left-3 text-gray-400" />
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-blue-800 transition duration-300 shadow-lg disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Admission Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admission;