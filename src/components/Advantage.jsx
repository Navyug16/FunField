import React from 'react';
import { CheckCircle2, Shield } from 'lucide-react';
import Heading from './ui/Heading';

const advantages = [
    { title: 'Rust-Proof Steel Pipes', info: 'Industrial grade GI pipes with anti-corrosion coating.' },
    { title: 'UV-Resistant High-Tensile Nets', info: 'High GSM HDPE nets tested for extreme weathering.' },
    { title: 'Child-Safe Rounded Edges', info: 'Specially designed joints to prevent injury during play.' },
];

const Advantage = () => {
    return (
        <section id="advantage" className="bg-arena-navy pt-16 pb-0 text-white overflow-hidden">
            <div className="section-container">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <Heading level={2} light className="mb-6">The Engineered Advantage</Heading>
                        <p className="text-white/80 mb-12 text-lg leading-relaxed border-l-2 border-arena-green/30 pl-6">
                            We don't just build, we engineer for longevity and safety. Every installation undergoes rigorous quality checks.
                        </p>

                        <div className="space-y-8">
                            {advantages.map((item, idx) => (
                                <div key={idx} className="flex gap-5 group">
                                    <div className="text-arena-green pt-1 group-hover:scale-110 transition-transform">
                                        <CheckCircle2 className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <Heading level={5} light className="mb-1 group-hover:text-arena-green transition-colors">{item.title}</Heading>
                                        <p className="text-white/60 leading-relaxed">{item.info}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 p-8 border border-arena-green/20 rounded-2xl flex flex-col sm:flex-row items-center gap-8 bg-white/5 backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Shield className="w-32 h-32" />
                            </div>
                            <div className="w-20 h-20 bg-arena-green/20 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                                <Shield className="w-10 h-10 text-arena-green" />
                            </div>
                            <div className="text-center sm:text-left">
                                <Heading level={4} light className="mb-2">1-Year Warranty & Net Tightening</Heading>
                                <p className="text-white/70">Professional maintenance support for every installation for total peace of mind.</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/5">
                        <img
                            src="https://images.unsplash.com/photo-1599586120429-48281b6f0ece?auto=format&fit=crop&q=80&w=2070"
                            alt="Steel Structure Detail"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advantage;
