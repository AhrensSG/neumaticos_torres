import React from 'react';
import { ShieldCheck, Users, History, Award } from 'lucide-react';

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">

                    {/* Text Content */}
                    <div className="mb-12 lg:mb-0">
                        <h2 className="text-base text-boca-blue font-semibold tracking-wide uppercase">Sobre Nosotros</h2>
                        <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Más de 20 años cuidando de tu vehículo
                        </h3>
                        <p className="mt-4 text-lg text-gray-500">
                            En Neumáticos Torres, somos una empresa familiar dedicada al servicio integral del automóvil.
                            Desde nuestros inicios, nos hemos comprometido a ofrecer la máxima calidad y seguridad a nuestros clientes.
                        </p>

                        <div className="mt-10 space-y-6">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-boca-blue text-white">
                                        <History className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg leading-6 font-medium text-gray-900">Experiencia Comprobada</h4>
                                    <p className="mt-2 text-base text-gray-500">
                                        Dos décadas de experiencia nos avalan como referentes en el sector en Valencia.
                                    </p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-boca-blue text-white">
                                        <Users className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg leading-6 font-medium text-gray-900">Trato Cercano</h4>
                                    <p className="mt-2 text-base text-gray-500">
                                        Nos enorgullece ofrecer un trato personal y honesto. Para nosotros, no eres un número, eres parte de la familia.
                                    </p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-boca-blue text-white">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg leading-6 font-medium text-gray-900">Garantía de Calidad</h4>
                                    <p className="mt-2 text-base text-gray-500">
                                        Trabajamos con las mejores marcas y herramientas de última generación para garantizar tu seguridad.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image/Visual Content */}
                    <div className="relative">
                        <div className="relative rounded-lg shadow-xl overflow-hidden bg-boca-blue aspect-w-16 aspect-h-9">
                            {/* Placeholder for workshop image, using a generic mechanic image for now */}
                            <img
                                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop"
                                alt="Equipo de Neumáticos Torres trabajando"
                                className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-boca-blue/40 to-transparent mix-blend-multiply"></div>
                        </div>

                        {/* Stats Card */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl border-l-4 border-boca-yellow hidden md:block">
                            <div className="flex items-center gap-4">
                                <Award className="h-10 w-10 text-boca-yellow" />
                                <div>
                                    <p className="text-3xl font-black text-gray-900">+5000</p>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide">Clientes Satisfechos</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
