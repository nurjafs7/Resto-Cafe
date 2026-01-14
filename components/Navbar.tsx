import React, { useState } from 'react';
import { Menu as MenuIcon, X, Coffee } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
  }`;

  const textClass = isScrolled ? 'text-coffee-900' : 'text-coffee-900 md:text-white';
  const mobileMenuBg = 'bg-white';

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang', href: '#features' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reservasi', href: '#reservation' },
  ];

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className={`flex items-center gap-2 font-serif font-bold text-2xl ${textClass}`}>
          <Coffee className={isScrolled ? "text-coffee-600" : "text-coffee-600 md:text-white"} />
          <span>Senja & Rasa</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium hover:text-gold-500 transition duration-300 ${textClass}`}
            >
              {link.name}
            </a>
          ))}
          <a
             href="#reservation"
             className="bg-gold-500 hover:bg-gold-600 text-white px-6 py-2 rounded-full font-medium transition duration-300 shadow-lg transform hover:-translate-y-0.5"
           >
             Pesan Sekarang
           </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-coffee-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden absolute top-full left-0 w-full ${mobileMenuBg} shadow-xl border-t border-coffee-100 p-6 flex flex-col space-y-4`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-coffee-800 font-medium text-lg block py-2 border-b border-coffee-50"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};