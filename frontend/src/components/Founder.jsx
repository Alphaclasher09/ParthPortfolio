import { motion } from 'framer-motion';

import founderImg from '../assets/founder.png';

const Founder = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            {/* Placeholder for Founder Image */}
            <div className="relative aspect-square md:aspect-[4/5] rounded-lg overflow-hidden border border-gray-800 group">
              <div className="absolute inset-0 bg-[#CBB89D]/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={founderImg} 
                alt="Parth - Founder" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-4 md:space-y-6 mt-8 lg:mt-0 text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Meet the <span className="text-gradient">Founder</span>
            </h2>
            <h3 className="text-lg md:text-xl text-[#CBB89D] font-medium tracking-wide uppercase">
              Lead Video Editor & Founder
            </h3>
            
            <div className="space-y-4 text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                With over 2 years of experience in video editing and post-production, I have worked with creators and brands to bring their visions to life. My approach combines technical precision with creative storytelling. 
              </p>
              <p>
                Every project is an opportunity to push boundaries and create something that resonates. From educational content to cinematic vlogs, I believe in the power of video to inform, inspire, and connect.
              </p>
            </div>

            <div className="pt-2 pb-4">
              <a 
                href="/about" 
                className="inline-block text-[#CBB89D] font-medium tracking-wide hover:text-white transition-colors uppercase text-sm border-b border-[#CBB89D] hover:border-white pb-1"
              >
                Read Full Story
              </a>
            </div>

            <div className="pt-2 flex justify-center lg:justify-start">
              <span className="font-heading text-2xl italic text-gray-500">Parth</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
