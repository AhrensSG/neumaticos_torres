import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-boca-blue text-white py-24 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-boca-yellow rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            VISÍTANOS EN <span className="text-boca-yellow">VALENCIA</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Sin cita previa para consultas rápidas. Trae tu coche y te asesoramos al momento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address Card */}
          <div className="bg-blue-900/50 border border-blue-800 p-8 rounded-2xl text-center hover:bg-blue-800/50 transition-colors group">
            <div className="bg-boca-yellow w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-boca-blue group-hover:scale-110 transition-transform">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Dirección</h3>
            <p className="text-blue-100">Calle Santos Justo y Pastor 123</p>
            <p className="text-blue-100 mb-4">46022 Valencia, España</p>
            <a 
              href="https://maps.google.com/?q=Calle+Santos+Justo+y+Pastor+123+Valencia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-boca-yellow hover:text-white font-semibold"
            >
              Ver en Mapa <ExternalLink size={16} className="ml-1" />
            </a>
          </div>

          {/* Contact Card */}
          <div className="bg-white text-boca-blue p-8 rounded-2xl text-center shadow-[0_0_30px_rgba(254,240,138,0.15)] transform md:-translate-y-4 relative z-10">
            <div className="bg-boca-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold text-boca-blue mb-2">Contacto Directo</h3>
            <p className="text-gray-600 mb-1">Teléfono:</p>
            <p className="text-2xl font-black text-boca-blue mb-4">960 000 000</p>
            <p className="text-gray-600 mb-1">Email:</p>
            <p className="font-medium text-boca-blue">neumaticos.torres@hotmail.com</p>
          </div>

          {/* Hours Card */}
          <div className="bg-blue-900/50 border border-blue-800 p-8 rounded-2xl text-center hover:bg-blue-800/50 transition-colors group">
            <div className="bg-boca-yellow w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-boca-blue group-hover:scale-110 transition-transform">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Horario Taller</h3>
            <div className="space-y-2 text-blue-100">
              <div className="flex justify-center space-x-2">
                <span className="font-semibold">Lunes - Viernes:</span>
                <span>09:00 - 19:00</span>
              </div>
              <div className="flex justify-center space-x-2">
                <span className="font-semibold">Sábados:</span>
                <span>09:00 - 13:30</span>
              </div>
              <div className="text-boca-yellow font-bold mt-2">Domingo: Cerrado</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;