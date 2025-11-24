import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react'; // Import icon for WhatsApp
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { AppSection } from './types';

function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);

  const handleNavigation = (section: AppSection) => {
    setCurrentSection(section);
    if (section === AppSection.SERVICES) {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === AppSection.ABOUT) {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === AppSection.CONTACT) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === AppSection.HOME) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      <Navbar currentSection={currentSection} onNavigate={handleNavigation} />

      <div id="home">
        <Hero onCtaClick={() => handleNavigation(AppSection.CONTACT)} />
      </div>

      <div id="services">
        <Services />
      </div>

      <About />

      <Testimonials />

      <div id="contact">
        <Contact />
      </div>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/34600000000" // Replace with real number if provided
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Chat en WhatsApp"
      >
        <MessageCircle size={32} fill="white" className="text-white" />
        <span className="absolute right-full mr-3 bg-white text-gray-800 px-2 py-1 rounded text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          ¡Escríbenos!
        </span>
      </a>
    </div>
  );
}

export default App;