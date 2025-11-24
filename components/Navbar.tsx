import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { AppSection } from '../types';

interface NavbarProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: AppSection.HOME, label: 'Inicio' },
    { id: AppSection.SERVICES, label: 'Servicios' },
    { id: AppSection.ABOUT, label: 'Sobre Nosotros' },
    { id: AppSection.CONTACT, label: 'Contacto' },
  ];

  return (
    <nav className="bg-boca-blue text-white sticky top-0 z-50 shadow-lg border-b-4 border-boca-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center flex-shrink-0 cursor-pointer group" onClick={() => onNavigate(AppSection.HOME)}>
            <div className="bg-boca-yellow text-boca-blue font-black text-2xl px-3 py-1 rounded -skew-x-12 mr-2 border-2 border-white transition-transform group-hover:rotate-3">
              NT
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight uppercase leading-none">Neumáticos</span>
              <span className="font-bold text-boca-yellow text-lg tracking-widest uppercase leading-none">Torres</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 
                    ${currentSection === item.id
                      ? 'bg-white text-boca-blue shadow-[0_0_10px_rgba(254,240,138,0.5)]'
                      : 'text-gray-100 hover:bg-boca-blue/80 hover:text-boca-yellow'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Contact Icons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4 text-boca-yellow">
            <div className="flex items-center space-x-2 text-sm font-bold bg-blue-900/50 px-4 py-2 rounded-full border border-blue-700">
              <Phone size={16} />
              <span>960 000 000</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-boca-yellow hover:text-white hover:bg-blue-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 pb-4 shadow-inner">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium 
                  ${currentSection === item.id
                    ? 'bg-boca-yellow text-boca-blue'
                    : 'text-white hover:bg-blue-800 hover:text-boca-yellow'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;