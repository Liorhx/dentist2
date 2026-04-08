import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Results', href: '#transformations' },
  { name: 'Team', href: '#team' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Emergency Banner */}
      <div className="bg-accent text-white py-2 px-6 text-center text-xs font-bold uppercase tracking-[0.2em] relative z-[60]">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-4">
          <span className="hidden sm:inline">Dental Emergency?</span>
          <a href="tel:+919621600000" className="underline hover:text-white/80 transition-colors">Call Now: +91 96216 00000</a>
        </div>
      </div>
      
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 mt-8 sm:mt-8',
          isScrolled ? 'bg-primary/90 backdrop-blur-md shadow-sm py-3 mt-0' : 'bg-transparent'
        )}
      >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col">
          <span className="text-2xl font-serif font-bold tracking-tight text-gray-900">
            CLINICA
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold -mt-1">
            Skin • Hair • Dental
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-gray-700 hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#book" 
            className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-accent/20"
          >
            Book Appointment
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <a href="tel:+919621600000" className="p-2 text-accent">
            <Phone size={20} />
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-900"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-primary shadow-xl border-t border-gray-100 md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-800 hover:text-highlight transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-accent text-white px-6 py-4 rounded-xl text-center font-bold transition-all shadow-lg shadow-accent/20"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
