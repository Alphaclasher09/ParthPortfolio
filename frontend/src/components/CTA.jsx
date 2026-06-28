import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[#0A0A0A] via-[#050505] to-[#111111] border-y border-gray-800">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
            Ready to <span className="text-gradient">transform</span> your content?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10">
            Let's discuss your project and create something exceptional together
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-block px-8 py-4 bg-[#CBB89D] text-[#0A0A0A] font-bold text-base md:text-lg rounded-sm hover:shadow-[0_0_20px_rgba(203,184,157,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
            >
              Book a call
            </a>
            <a 
              href="https://wa.me/8999202395" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block px-8 py-4 border border-[#25D366] text-white font-bold text-base md:text-lg rounded-sm hover:bg-[#25D366] hover:border-[#25D366] hover:text-[#0A0A0A] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
            >
              Contact via Whatsapp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
