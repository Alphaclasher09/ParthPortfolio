import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import youtubeThumbnail from '../assets/youtube-thumbnail.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/90 to-[#0A0A0A] z-10" />
        {/* Placeholder for a cinematic background image or looping video */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 text-white max-w-4xl mx-auto leading-tight"
        >
          Premium Video Editing for <span className="text-gradient">Creators and Brands</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Transform raw footage into cinematic stories that captivate audiences and drive results.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a 
            href="#contact" 
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-4 bg-[#CBB89D] text-[#0A0A0A] font-semibold text-base md:text-lg rounded-sm hover:shadow-[0_0_20px_rgba(203,184,157,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            Book a Call
          </a>
          <a 
            href="#portfolio" 
            onClick={(e) => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-4 border border-gray-600 text-white font-semibold text-base md:text-lg rounded-sm hover:border-[#CBB89D] hover:text-[#CBB89D] transition-all duration-300 w-full sm:w-auto text-center"
          >
            View Portfolio
          </a>
        </motion.div>

        {/* Showreel Callout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 md:mt-24 max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-heading font-bold mb-3 text-white">Watch our latest work</h3>
          <p className="text-gray-400 mb-8">See how we transform raw footage into compelling visual stories</p>
          
          <a href="https://www.youtube.com/watch?si=khw1FMuchLxduvOE&v=JUUxN59XvVs&feature=youtu.be" target="_blank" rel="noreferrer" className="block relative group rounded-xl overflow-hidden border border-gray-800 cursor-pointer shadow-2xl">
            <div className="absolute inset-0 bg-[#0A0A0A]/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img 
              src={youtubeThumbnail} 
              alt="Latest Work Thumbnail" 
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-20 h-20 bg-[#CBB89D] rounded-full flex items-center justify-center text-[#0A0A0A] shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-[#0A0A0A] border-b-8 border-b-transparent ml-1" />
              </div>
            </div>
          </a>
          
          <div className="mt-6">
            <a 
              href="#portfolio" 
              onClick={(e) => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-[#CBB89D] font-medium tracking-wide hover:text-white transition-colors uppercase text-sm border-b border-[#CBB89D] hover:border-white pb-1"
            >
              View Full Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
