import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const faqs = [
  {
    question: "What is your typical turnaround time?",
    answer: "Most projects are completed within 3 business days for the Basic Tier, 5-7 days for Professional, and 7-10 days for Premium. Rush delivery is available for an additional 30% fee, with projects completed in 2-3 business days."
  },
  {
    question: "What file formats do you accept?",
    answer: "We work with all major video formats including MP4, MOV, AVI, ProRes, and DNxHD. We can also work with footage from any camera brand (Sony, Canon, Panasonic, DJI, GoPro) or smartphone. If you have a specific format, just ask."
  },
  {
    question: "How do I send you my footage?",
    answer: "We accept footage via Google Drive, WeTransfer, or Frame.io. For large projects, we recommend using Frame.io for seamless collaboration and feedback. We will provide a secure upload link after booking."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a satisfaction guarantee. If you are not happy with the first draft, we will work with you through revisions until you are satisfied. Refunds are available within 48 hours of the first draft delivery if the project does not meet the agreed scope."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
          >
            Frequently asked <span className="text-gradient">questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Everything you need to know about our editing services
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-800 rounded-lg overflow-hidden bg-[#050505] hover:border-[#CBB89D]/40 transition-colors duration-300 group"
            >
              <button
                className="w-full px-4 py-4 md:px-6 md:py-5 flex justify-between items-center focus:outline-none group-hover:bg-[#111111] transition-colors duration-300"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-heading font-semibold text-left text-lg text-gray-200 group-hover:text-[#CBB89D] transition-colors duration-300">{faq.question}</span>
                <FaChevronDown 
                  className={`text-[#CBB89D] transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-4 pb-4 md:px-6 md:pb-5 text-gray-400 leading-relaxed border-t border-gray-800/50 pt-4 text-sm md:text-base group-hover:bg-[#111111] transition-colors duration-300">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
