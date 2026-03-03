import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Heading from '../components/ui/Heading';
import Button from '../components/ui/Button';

const serviceData = {
    'box-cricket': {
        title: 'Box Cricket Arenas',
        tagline: 'Industrial-Grade Excellence for the Ultimate Game.',
        image: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&q=80&w=2070',
        description: 'Our Box Cricket installations are designed to withstand high-impact play. We use heavy-duty galvanized steel for the structure and high-GSM netting that ensures safety for players and spectators alike.',
        features: ['Anti-Corrosion GI Pipe Structure', 'UV-Treated Nylon Netting', 'Professional LED Floodlighting'],
        detailImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=2070'
    },
    'pickleball': {
        title: 'Pickleball Courts',
        tagline: 'Expertly surfaced for the fastest growing sport.',
        image: 'https://images.unsplash.com/photo-1626225013098-971719b16960?auto=format&fit=crop&q=80&w=2070',
        description: 'Our pickleball courts feature multi-layer acrylic surfacing for optimal bounce and player comfort. We handle everything from base preparation to final line marking.',
        features: ['Cushioned Multi-Layer Acrylic Surface', 'Official USAPA Dimensions', 'Heavy-Duty Net Systems'],
        detailImage: 'https://images.unsplash.com/photo-1599586120429-48281b6f0ece?auto=format&fit=crop&q=80&w=2070'
    },
    'tennis': {
        title: 'Professional Tennis Courts',
        tagline: 'ITF standard surfaces for championship play.',
        image: 'https://images.unsplash.com/photo-1595435063627-ef3e41bcd8fa?auto=format&fit=crop&q=80&w=2070',
        description: 'We specialize in high-performance tennis court construction, including sub-base engineering and premium acrylic surfacing that meets ITF standards.',
        features: ['ITF Compliant Acrylic Surfacing', 'Precision Perimeter Lighting', 'Pro-Grade Netting Systems'],
        detailImage: 'https://images.unsplash.com/photo-1599586120429-48281b6f0ece?auto=format&fit=crop&q=80&w=2070'
    },
    'basketball': {
        title: 'Basketball Court Construction',
        tagline: 'High-bounce, high-durability surfaces.',
        image: 'https://images.unsplash.com/photo-1546519638-68e1004db24b?auto=format&fit=crop&q=80&w=2070',
        description: 'From backyard half-courts to full-size professional arenas, our modular and poly-surface basketball courts provide the ultimate grip and performance.',
        features: ['Shock-Absorbent Synthetic Flooring', 'Professional Hydraulic Hoop Units', 'Durable Court Markings'],
        detailImage: 'https://images.unsplash.com/photo-1533923156502-be3153028e1c?auto=format&fit=crop&q=80&w=2070'
    },
    'football': {
        title: 'Artificial Turf Football Fields',
        tagline: 'FIFA-quality turf for all-weather performance.',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2070',
        description: 'Our football field installations use premium non-abrasive turf with advanced drainage systems, ensuring your facility remains playable 365 days a year.',
        features: ['Non-Abrasive FIFA Grade Turf', 'Advanced Drainage Sub-Base', 'Professional Perimeter Netting'],
        detailImage: 'https://images.unsplash.com/photo-1431324155629-1a6eda1eed15?auto=format&fit=crop&q=80&w=2070'
    },
    'safety-netting': {
        title: 'Industrial Safety Netting',
        tagline: 'Engineered security for high-rise environments.',
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=2070',
        description: 'We provide heavy-duty security and containment netting for residential townships, sports arenas, and industrial sites, using only high-tensile HDPE materials.',
        features: ['High-GSM UV Resistant Netting', 'Custom Steel Fastening Systems', 'Professional On-Site Installation'],
        detailImage: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=2070'
    }
};

const ServiceDetail = () => {
    const { slug } = useParams();
    const data = serviceData[slug];

    if (!data) return <Navigate to="/services" />;

    return (
        <div className="min-h-screen">
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-arena-navy/60 z-10"></div>
                <img
                    src={data.image}
                    alt={data.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-20 text-center text-white px-6">
                    <Heading level={1} light className="mb-4">{data.title}</Heading>
                    <p className="text-xl opacity-90">{data.tagline}</p>
                </div>
            </section>

            <section className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <Heading level={2} className="mb-6">Engineering Specifications</Heading>
                        <p className="text-arena-grey-light mb-8 leading-relaxed">
                            {data.description}
                        </p>
                        <ul className="space-y-4 mb-8">
                            {data.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <span className="w-2 h-2 bg-arena-green rounded-full"></span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <Button variant="primary">Get a Quote</Button>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                        <img src={data.detailImage} alt="Details" className="w-full h-auto" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;
