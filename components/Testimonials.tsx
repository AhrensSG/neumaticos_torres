import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    rating: number;
    image: string;
    color: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: 'Carlos Martínez',
        role: 'Cliente Habitual',
        content: 'Excelente servicio. Llevo años trayendo mis coches aquí y siempre me han tratado con honestidad y rapidez. Muy recomendables.',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        color: 'bg-blue-50'
    },
    {
        id: 2,
        name: 'Laura García',
        role: 'Cliente Nuevo',
        content: 'Me solucionaron un problema de alineación que en otro taller no supieron ver. El precio fue muy justo y el trato inmejorable.',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        color: 'bg-yellow-50'
    },
    {
        id: 3,
        name: 'Antonio Ruiz',
        role: 'Taxista',
        content: 'Como profesional del volante, necesito confianza y rapidez. Neumáticos Torres nunca me falla. Son los mejores de Valencia.',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/men/86.jpg',
        color: 'bg-green-50'
    }
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Blobs */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-boca-yellow/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-boca-blue/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-boca-blue/10 text-boca-blue text-sm font-semibold tracking-wide uppercase mb-2">
                        Testimonios
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
                        Voces de <span className="text-boca-blue">Confianza</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={`relative p-8 rounded-[2rem] ${testimonial.color} shadow-xl border-2 border-white transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col`}
                            style={{ marginTop: index % 2 !== 0 ? '2rem' : '0' }} // Staggered effect
                        >
                            <div className="absolute -top-6 left-8 bg-white p-3 rounded-full shadow-lg border border-gray-100">
                                <Quote className="h-8 w-8 text-boca-blue fill-current opacity-20" />
                            </div>

                            <div className="mb-6 mt-4">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 text-lg leading-relaxed font-medium">
                                    "{testimonial.content}"
                                </p>
                            </div>

                            <div className="mt-auto flex items-center pt-6 border-t border-black/5">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-boca-yellow rounded-full blur-sm opacity-50"></div>
                                    <img
                                        className="relative h-14 w-14 rounded-full object-cover border-2 border-white shadow-sm"
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                    />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-bold text-gray-900 leading-none">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500 mt-1 font-medium uppercase tracking-wider">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
