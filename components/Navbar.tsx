import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Услуги', href: '#services' },
    { name: 'Ценности', href: '#values' },
    { name: 'Преимущества', href: '#advantages' },
    { name: 'Контакты', href: '#contact' },
  ];

  // Determine navbar appearance based on scroll state or if menu is open
  const isSolid = scrolled || isOpen;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isSolid ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className={`p-2 rounded-lg text-white shadow-lg transform group-hover:rotate-12 transition-transform duration-300 ${isSolid ? 'bg-primary-500' : 'bg-white/20 backdrop-blur-sm'}`}>
              <Sparkles size={24} strokeWidth={2.5} className={isSolid ? 'text-white' : 'text-white'} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`text-xl font-bold tracking-tight transition-colors ${isSolid ? 'text-gray-900' : 'text-white'}`}>
                Будет<span className={isSolid ? 'text-primary-500' : 'text-primary-300'}>Чисто</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary-500 ${isSolid ? 'text-gray-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full transition-all transform hover:scale-105 shadow-lg"
            >
              <Phone size={16} />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${isSolid ? 'text-gray-900' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col space-y-4 p-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-primary-500 py-2 border-b border-gray-50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              onClick={() => setIsOpen(false)}
              className="flex justify-center items-center space-x-2 bg-primary-500 text-white px-5 py-3 rounded-xl mt-2 active:scale-95 transition-transform"
            >
              <Phone size={18} />
              <span>Позвонить</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;