import React from 'react';
import { Disc, Wrench, Move, Zap, Settings, Search } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'Venta de Neumáticos',
    description: 'Todas las marcas y modelos. Asesoramiento experto para elegir la mejor opción para tu vehículo.',
    icon: <Disc className="w-8 h-8 text-boca-yellow" />,
    image: '/NEUMATICOS  DE TODO TIPO.png'
  },
  {
    id: '2',
    title: 'Alineado de Dirección',
    description: 'Tecnología láser 3D para asegurar que tus ruedas pisen correctamente y duren más.',
    icon: <Move className="w-8 h-8 text-boca-yellow" />,
    image: '/ALINEACION.png'
  },
  {
    id: '3',
    title: 'Mecánica Rápida',
    description: 'Cambio de aceite, filtros y revisiones generales para mantener tu coche a punto.',
    icon: <Wrench className="w-8 h-8 text-boca-yellow" />,
    image: '/MECANICA-RAPIDA.png'
  },
  {
    id: '4',
    title: 'Frenos y Amortiguadores',
    description: 'Sustitución de pastillas, discos y amortiguadores. Tu seguridad es lo primero.',
    icon: <Settings className="w-8 h-8 text-boca-yellow" />,
    image: '/NEUMATICOS-TORRES.png'
  },
  {
    id: '5',
    title: 'Distribución',
    description: 'Cambio de correa de distribución y bomba de agua. Evita averías costosas.',
    icon: <Zap className="w-8 h-8 text-boca-yellow" />,
    image: '/DISTRIBUCION.png'
  },
  {
    id: '6',
    title: 'Pulido de Faros',
    description: 'Recupera la visibilidad nocturna y mejora la estética de tu coche.',
    icon: <Search className="w-8 h-8 text-boca-yellow" />,
    image: '/PULIDO-FARO.png'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-boca-blue font-semibold tracking-wide uppercase">Nuestros Servicios</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Soluciones Integrales para tu Automóvil
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            En Neumáticos Torres combinamos experiencia y tecnología para ofrecerte el mejor servicio en Valencia.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="flex flex-col rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border border-gray-100 group">
              <div className="flex-shrink-0 relative h-48 overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={service.image}
                  alt={service.title}
                />
                <div className="absolute top-4 right-4 bg-boca-blue/90 p-2 rounded-full shadow-md">
                  {service.icon}
                </div>
              </div>
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-boca-blue transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base text-gray-500">
                    {service.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center">
                  <span className="text-sm font-medium text-boca-blue hover:underline cursor-pointer">
                    Saber más &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;