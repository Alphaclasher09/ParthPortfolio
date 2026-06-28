import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Oumer',
    role: 'Content Creator',
    content: "Working with Parth has completely transformed my channel. The retention rate on my videos skyrocketed thanks to his incredible pacing and storytelling abilities. He doesn't just edit; he elevates the content.",
  },
  {
    name: 'Nishant',
    role: 'Educator & Brand Builder',
    content: "Parth is an absolute professional. The cinematic quality he brings to even the simplest footage is mind-blowing. He understands the exact vibe I'm going for every single time. Highly recommended!",
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
          >
            What <span className="text-gradient">clients say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Real feedback from creators and brands I have worked with
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#0A0A0A] p-6 md:p-10 rounded-lg border border-gray-800 relative group"
            >
              <FaQuoteLeft className="text-4xl text-[#CBB89D]/20 absolute top-6 right-8 group-hover:text-[#CBB89D]/40 transition-colors" />
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 relative z-10 italic">
                "{test.content}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-xl font-bold text-[#CBB89D] mr-4">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white">{test.name}</h4>
                  <p className="text-sm text-gray-500">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/testimonials" 
            className="inline-block text-[#CBB89D] font-medium tracking-wide hover:text-white transition-colors uppercase text-sm border-b border-[#CBB89D] hover:border-white pb-1"
          >
            Read more testimonials
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
