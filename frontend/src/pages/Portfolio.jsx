import { motion } from 'framer-motion';
import PortfolioGrid from '../components/PortfolioGrid';
import CTA from '../components/CTA';

const Portfolio = () => {
  return (
    <div id="portfolio-page" className="bg-[#0A0A0A]">
      <section className="py-24 bg-[#0A0A0A]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-heading font-bold mb-4"
            >
              Our <span className="text-gradient">Work</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 max-w-2xl mx-auto"
            >
              A selection of our best cinematic edits, storytelling masterpieces, and engaging educational content.
            </motion.p>
          </div>
          
          <PortfolioGrid />
        </div>
      </section>
      <CTA />
    </div>
  );
};

export default Portfolio;
