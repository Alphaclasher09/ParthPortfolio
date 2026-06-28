import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home', path: '/' },
    { name: 'About', id: 'about', path: '/about' },
    { name: 'Services', id: 'services', path: '/services' },
    { name: 'Portfolio', id: 'portfolio', path: '/portfolio' },
    { name: 'Testimonials', id: 'testimonials', path: '/testimonials' },
    { name: 'FAQ', id: 'faq', path: '/faq' },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== '/') {
      // If not on home page, navigate to home page with hash
      window.location.href = `/#${link.id}`;
      return;
    }

    const element = document.getElementById(link.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== '/') {
      window.location.href = `/#contact`;
      return;
    }

    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleNavClick(e, navLinks[0])} className="text-2xl font-heading font-bold tracking-wider text-gradient">
          PARTHCREATES
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link)}
              className="text-sm tracking-wide transition-colors duration-300 hover:text-[#CBB89D] text-gray-300 cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleContactClick}
            className="px-6 py-2 border border-[#CBB89D] text-[#CBB89D] hover:bg-[#CBB89D] hover:text-[#0A0A0A] transition-all duration-300 rounded-sm font-medium cursor-pointer"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-[#CBB89D]">
            {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0A0A0A] border-t border-gray-800 py-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col space-y-4 px-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link)}
                  className="text-lg transition-colors duration-300 text-gray-300 hover:text-[#CBB89D]"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleContactClick}
                className="mt-4 text-center px-6 py-3 bg-[#CBB89D] text-[#0A0A0A] font-semibold rounded-sm"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
