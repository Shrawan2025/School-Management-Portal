import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import api from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/contacts', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message', error);
      alert('Failed to send message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-primary mb-4">Contact Us</h1>
        <p className="text-gray-600 text-lg">We'd love to hear from you. Get in touch with us!</p>
        <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-1 space-y-8">
          <div className="flex items-start bg-white p-6 rounded-xl shadow-md hover-scale">
            <FaMapMarkerAlt className="text-3xl text-primary mt-1 mr-4" />
            <div>
              <h3 className="font-bold text-xl mb-2">Our School</h3>
              <p className="text-gray-600">Buddhanagar<br />Gulariya, Nepal</p>
            </div>
          </div>
          <div className="flex items-start bg-white p-6 rounded-xl shadow-md hover-scale">
            <FaPhoneAlt className="text-3xl text-primary mt-1 mr-4" />
            <div>
              <h3 className="font-bold text-xl mb-2">Call Us</h3>
              <p className="text-gray-600">084-42238<br />084-42238</p>
            </div>
          </div>
          <div className="flex items-start bg-white p-6 rounded-xl shadow-md hover-scale">
            <FaEnvelope className="text-3xl text-primary mt-1 mr-4" />
            <div>
              <h3 className="font-bold text-xl mb-2">Email Us</h3>
              <p className="text-gray-600">info@littleheaven.edu.np<br />admissions@littleheaven.edu.np</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  placeholder="Inquiry"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-800 transition duration-300 shadow disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* ===== Google Map Section ===== */}
          <div className="mt-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d310.76552711875763!2d81.34925973424694!3d28.210029072908632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39988ff85ec59311%3A0xff9e537219563e26!2sLittle%20Heaven%20English%20Academy!5e0!3m2!1sen!2snp!4v1771834004157!5m2!1sen!2snp"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Little Heaven English Academy Location"
              className="rounded-xl shadow-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;