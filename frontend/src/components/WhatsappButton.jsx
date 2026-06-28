import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const WhatsappButton = () => {
  const phoneNumber = '918999202395';
  const message = 'Hi Parth, I am interested in your video editing services!';

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contact on WhatsApp"
    >
      <FaWhatsapp size={32} />
    </motion.a>
  );
};

export default WhatsappButton;
