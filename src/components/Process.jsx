import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Layout, Settings, HardHat } from 'lucide-react';
import Heading from './ui/Heading';

const steps = [
    {
        icon: <Ruler className="w-8 h-8" />,
        title: "Precision Survey",
        description: "Laser-accurate site measurements to ensure perfect fit and structural safety audit."
    },
    {
        icon: <Layout className="w-8 h-8" />,
        title: "CAD Design",
        description: "Bespoke 3D structural mapping and optimal light/airflow simulation."
    },
    {
        icon: <Settings className="w-8 h-8" />,
        title: "Smart Fabrication",
        description: "Industrial-grade steel processing with anti-corrosive engineering."
    },
    {
        icon: <HardHat className="w-8 h-8" />,
        title: "Safety Installation",
        description: "Professional field team mounting with signature net-tensioning technology."
    }
];

const Process = () => {
    return (
        <section className="bg-arena-navy py-24 relative overflow-hidden">
            {/* Background Branding */}
            <div className="absolute top-0 right-0 p-24 opacity-[0.02] select-none pointer-events-none">
                <h2 className="text-[20rem] font-black uppercase leading-none">PROCESS</h2>
            </div>

            <div className="section-container relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-arena-green font-bold uppercase tracking-[0.3em] text-xs mb-4">How we build</p>
                        <Heading level={2} light className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                            The Engineering <span className="text-arena-green">Journey</span>
                        </Heading>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 border border-white/10 p-8 rounded-3xl group hover:border-arena-green/50 transition-all duration-500 relative"
                        >
                            {/* Step Number */}
                            <div className="absolute top-8 right-8 text-4xl font-black text-white/5 group-hover:text-arena-green/10 transition-colors">
                                0{idx + 1}
                            </div>

                            <div className="w-16 h-16 bg-arena-green/10 rounded-2xl flex items-center justify-center text-arena-green mb-8 group-hover:scale-110 group-hover:bg-arena-green group-hover:text-white transition-all duration-500">
                                {step.icon}
                            </div>

                            <Heading level={4} light className="mb-4 text-xl group-hover:text-arena-green transition-colors">
                                {step.title}
                            </Heading>
                            <p className="text-white/60 leading-relaxed text-sm">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
