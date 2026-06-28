import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';

const VideoCard = ({ video, index }) => {
  return (
    <motion.a
      href={video.url}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group block cursor-pointer relative rounded-lg overflow-hidden border border-gray-800 bg-[#050505]"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0A]/40 group-hover:bg-transparent transition-colors duration-300 z-10" />
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 bg-[#CBB89D] rounded-full flex items-center justify-center text-[#0A0A0A] shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
            <FaPlay className="ml-1 text-xl" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-xs font-heading tracking-widest uppercase text-[#CBB89D] mb-2">
          {video.category}
        </div>
        <h3 className="text-xl font-heading font-semibold text-white group-hover:text-[#CBB89D] transition-colors line-clamp-2">
          {video.title}
        </h3>
      </div>
    </motion.a>
  );
};

export default VideoCard;
