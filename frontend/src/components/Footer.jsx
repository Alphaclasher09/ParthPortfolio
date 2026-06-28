import { Link } from 'react-router-dom';
import { FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-heading font-bold text-gradient inline-block mb-4">
              PARTHCREATES
            </Link>
            <p className="text-gray-400 max-w-sm">
              Transform raw footage into cinematic stories that captivate and inspire.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-400 hover:text-[#CBB89D] transition-colors cursor-pointer">Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-400 hover:text-[#CBB89D] transition-colors cursor-pointer">About</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-400 hover:text-[#CBB89D] transition-colors cursor-pointer">Services</a></li>
              <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-400 hover:text-[#CBB89D] transition-colors cursor-pointer">Portfolio</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-400 hover:text-[#CBB89D] transition-colors cursor-pointer">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-6 text-white">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/parthcreates07?igsh=MXdhbTZsd3kyeXc0dQ==" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-[#CBB89D] hover:text-[#0A0A0A] transition-all">
                <FaInstagram size={20} />
              </a>
              <a href="https://www.youtube.com/@parthcreates07?si=dAVv2T8PXgRgyj1x" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-[#CBB89D] hover:text-[#0A0A0A] transition-all">
                <FaYoutube size={20} />
              </a>
              <a href="https://wa.me/918999202395" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-[#CBB89D] hover:text-[#0A0A0A] transition-all">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ParthCreates. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <Link to="#" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
