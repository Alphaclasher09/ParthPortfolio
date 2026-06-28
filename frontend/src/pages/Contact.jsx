import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${apiUrl}/api/contact`, formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ 
        loading: false, 
        success: false, 
        error: err.response?.data?.message || 'Something went wrong. Please try again.' 
      });
    }
  };

  return (
    <div id="contact" className="pt-16 md:pt-20 min-h-screen bg-[#0A0A0A]">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-4"
            >
              Let's <span className="text-gradient">Connect</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto"
            >
              Ready to elevate your content? Fill out the form below or reach out directly to discuss your vision.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-white">Contact Information</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#050505] border border-gray-800 rounded-full flex items-center justify-center text-[#CBB89D] mr-6 shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm tracking-widest uppercase mb-1">Email</h4>
                    <a href="mailto:parthcreates07@gmail.com" className="text-base md:text-xl text-white break-all hover:text-[#CBB89D] transition-colors">
                      parthcreates07@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#050505] border border-gray-800 rounded-full flex items-center justify-center text-[#CBB89D] mr-6 shrink-0">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm tracking-widest uppercase mb-1">Phone</h4>
                    <a href="tel:+918999202395" className="text-base md:text-xl text-white hover:text-[#CBB89D] transition-colors">
                      +91 8999 202 395
                    </a>
                  </div>
                </div>

              </div>

            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-[#050505] p-6 md:p-10 rounded-lg border border-gray-800 mt-8 md:mt-0"
            >
              <h2 className="text-2xl font-heading font-bold mb-8 text-white">Send a Message</h2>
              
              {status.success ? (
                <div className="bg-green-900/30 border border-green-800 text-green-400 p-4 md:p-6 rounded-md text-center">
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p>Thanks for reaching out. We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status.error && (
                    <div className="bg-red-900/30 border border-red-800 text-red-400 p-4 rounded-md">
                      {status.error}
                    </div>
                  )}
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#0A0A0A] border border-gray-800 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#CBB89D] transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#0A0A0A] border border-gray-800 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#CBB89D] transition-colors"
                      placeholder="Your Email"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#0A0A0A] border border-gray-800 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#CBB89D] transition-colors"
                      placeholder="Your Number"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-[#0A0A0A] border border-gray-800 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#CBB89D] transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="w-full bg-[#CBB89D] text-[#0A0A0A] font-bold text-lg py-4 rounded-sm hover:bg-white transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status.loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
