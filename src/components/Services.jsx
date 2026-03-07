import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Activity, Target, ShieldCheck, Truck, Sun } from 'lucide-react';
import Card from './ui/Card';
import Heading from './ui/Heading';

const services = [
    { title: 'Box Cricket', desc: 'Professional grade cricket nets with high-tensile steel frame.', icon: Trophy, slug: 'box-cricket' },
    { title: 'Pickleball', desc: 'Expert court surfacing and netting for the fastest growing sport.', icon: Activity, slug: 'pickleball' },
    { title: 'Tennis', desc: 'ITF standard court construction and high-visibility lighting.', icon: Target, slug: 'pickleball' }, // Reusing pickleball for now
    { title: 'Basketball', desc: 'Durable multi-sport flooring with integrated hoop systems.', icon: ShieldCheck, slug: 'pickleball' },
    { title: 'Football', desc: 'Premium artificial turf with professional drainage systems.', icon: Truck, slug: 'box-cricket' },
    { title: 'Safety Netting', desc: 'UV-resistant high-tensile nets for townships and societies.', icon: Sun, slug: 'box-cricket' },
];

const Services = () => {
    return (
        <section id="services" className="section-container bg-grid">
            <div className="text-center mb-16">
                <Heading level={2} className="mb-4">Our Core Offerings</Heading>
                <div className="w-24 h-1.5 bg-arena-orange mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, idx) => (
                    <Link key={idx} to={`/services/${service.slug}`}>
                        <Card className="group h-full">
                            <div className="w-14 h-14 bg-arena-green rounded-2xl flex items-center justify-center mb-6 group-hover:bg-arena-orange transition-colors duration-300 shadow-lg shadow-arena-green/20 group-hover:shadow-arena-orange/20">
                                <service.icon className="text-white w-7 h-7" />
                            </div>
                            <Heading level={4} className="mb-3 group-hover:text-arena-orange transition-colors">{service.title}</Heading>
                            <p className="text-arena-grey/70 leading-relaxed">{service.desc}</p>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Services;
