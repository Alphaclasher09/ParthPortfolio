import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const services = [
  {
    title: 'Informative and Educational Content editing',
    description: 'Transform complex ideas into engaging visual narratives. Perfect for tutorials, courses, and knowledge-sharing content that educates and inspires.',
    icon: '📚',
    bullets: [
      'Dynamic pacing and visual storytelling',
      'Motion graphics and text overlays',
      'Color grading for professional polish',
      'Audio enhancement and mixing'
    ]
  },
  {
    title: 'Cinematic vlog, event & storytelling editing',
    description: 'Capture the emotion and energy of your moments. From vlogs to weddings, we craft cinematic experiences that resonate.',
    icon: '🎬',
    bullets: [
      'Cinematic color grading and effects',
      'Emotional music selection and sound design',
      'Smooth transitions and pacing',
      'Highlight reels and extended cuts'
    ]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Specialized editing services tailored to your content needs
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-[#0A0A0A] border border-gray-800 p-6 md:p-10 rounded-lg hover:border-[#CBB89D]/50 transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-4xl mb-6 bg-gray-900 w-16 h-16 flex items-center justify-center rounded-full transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-white">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start text-gray-300">
                    <FaCheckCircle className="text-[#CBB89D] mt-1 mr-3 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
