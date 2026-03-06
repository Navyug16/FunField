import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Activity, Target, ShieldCheck, Truck, Sun } from 'lucide-react';
import Card from '../components/ui/Card';
import Heading from '../components/ui/Heading';

const services = [
    {
        title: 'Box Cricket',
        desc: 'Premium GI structural cages with high-GSM UV-treated netting and professional-grade turf installation for high-impact play.',
        icon: Trophy,
        slug: 'box-cricket',
        image: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Pickleball',
        desc: 'USAPA-standard acrylic multi-layer cushioning and precision line marking designed for professional championship performance.',
        icon: Activity,
        slug: 'pickleball',
        image: 'https://images.unsplash.com/photo-1626225013098-971719b16960?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Tennis',
        desc: 'ITF-compliant synthetic and acrylic surfacing with automated drainage systems and anti-glare professional LED illumination.',
        icon: Target,
        slug: 'tennis',
        image: 'https://images.unsplash.com/photo-1595435063627-ef3e41bcd8fa?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Basketball',
        desc: 'High-impact shock-absorbent poly-surfacing with professional-grade hydraulic hoop systems and modular court configurations.',
        icon: ShieldCheck,
        slug: 'basketball',
        image: 'https://images.unsplash.com/photo-1546519638-68e1004db24b?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Football',
        desc: 'FIFA-quality non-abrasive artificial turf with advanced sub-surface drainage engineering for 365-day all-weather playability.',
        icon: Trophy,
        slug: 'football',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Safety Netting',
        desc: 'Industrial-strength high-tensile HDPE nets engineered for multi-story residential townships and large commercial complexes.',
        icon: Sun,
        slug: 'safety-netting',
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800'
    },
];

import { Helmet } from 'react-helmet-async';

const ServicesPage = () => {
    return (
        <div className="section-container pt-32">
            <Helmet>
                <title>FunField Services | Box Cricket, Pickleball, Tennis & More</title>
                <meta name="description" content="Explore our range of sports infrastructure services including Box Cricket, Pickleball, Tennis, Basketball, and Football turf installation." />
                <meta name="keywords" content="box cricket turf, pickleball court construction, basketball court surfacing, football turf, safety netting" />
            </Helmet>
            <div className="text-center mb-16">
                <Heading level={1} className="mb-4">Our Services</Heading>
                <p className="text-xl text-arena-grey-light max-w-2xl mx-auto">
                    We provide turnkey engineered solutions for all your sports infrastructure needs, from design to installation.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                {services.map((service, idx) => (
                    <Link key={idx} to={`/services/${service.slug}`}>
                        <Card className="group h-full overflow-hidden p-0">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 w-12 h-12 bg-arena-green rounded-xl flex items-center justify-center group-hover:bg-arena-orange transition-colors duration-300 shadow-lg">
                                    <service.icon className="text-white w-6 h-6" />
                                </div>
                            </div>
                            <div className="p-8">
                                <Heading level={4} className="mb-3 group-hover:text-arena-orange transition-colors">{service.title}</Heading>
                                <p className="text-arena-grey/70 leading-relaxed mb-6">{service.desc}</p>
                                <span className="text-arena-green font-bold group-hover:text-arena-orange transition-colors flex items-center gap-2">
                                    Learn More <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                </span>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ServicesPage;
