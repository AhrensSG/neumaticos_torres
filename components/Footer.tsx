import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-lg font-bold text-white">Neumáticos Torres</span>
          <p className="text-sm">© {new Date().getFullYear()} Todos los derechos reservados.</p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-boca-yellow transition-colors">Aviso Legal</a>
          <a href="#" className="hover:text-boca-yellow transition-colors">Privacidad</a>
          <a href="#" className="hover:text-boca-yellow transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;