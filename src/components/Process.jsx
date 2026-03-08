import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Layout, Settings, HardHat, Check } from 'lucide-react';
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
        <section className="bg-[#0A0F1A] py-16 md:py-24 relative overflow-hidden">
            {/* Background Branding - Centered and scaled to viewport to prevent clipping */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none hidden sm:block">
                <h2 className="text-[20vw] font-black uppercase leading-none text-white tracking-tighter whitespace-nowrap">
                    PROCESS
                </h2>
            </div>

            <div className="section-container relative z-10">
                <div className="text-center mb-16 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-arena-green font-bold uppercase tracking-[0.3em] text-xs mb-4">How we build</p>
                        <Heading level={2} light className="text-4xl md:text-6xl font-black uppercase tracking-tighter !leading-tight">
                            The Engineering <span className="text-arena-green text-glow">Journey</span>
                        </Heading>
                    </motion.div>
                </div>

                {/* Mobile Vertical Timeline */}
                <div className="md:hidden relative px-4 flex flex-col space-y-12">
                    {/* Vertical Connecting Line */}
                    <div className="absolute left-10 top-0 bottom-0 w-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: '100%' }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="bg-arena-green w-full origin-top"
                        />
                    </div>

                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative flex items-start gap-8"
                        >
                            {/* Step Indicator */}
                            <div className="relative z-10">
                                <motion.div
                                    initial={{ scale: 0.8, backgroundColor: "#0A0F1A", borderColor: "rgba(255,255,255,0.2)" }}
                                    whileInView={{
                                        scale: 1,
                                        backgroundColor: "#4CAF50",
                                        borderColor: "#4CAF50",
                                        boxShadow: "0 0 20px rgba(76, 175, 80, 0.4)"
                                    }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    viewport={{ once: true }}
                                    className="w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3, delay: 0.5 }}
                                        viewport={{ once: true }}
                                    >
                                        <Check className="w-6 h-6 text-white" />
                                    </motion.div>
                                </motion.div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 pt-1">
                                <h4 className="text-white text-xl font-black uppercase tracking-tight mb-2">
                                    <span className="text-arena-green mr-2">Step {idx + 1}:</span>
                                    {step.title}
                                </h4>
                                <p className="text-white/50 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -15, scale: 1.03 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 20,
                                opacity: { duration: 0.4 }
                            }}
                            viewport={{ once: true }}
                            className="bg-white/[0.03] backdrop-blur-sm border border-white/10 p-10 rounded-[2.5rem] group hover:bg-white/[0.08] hover:border-arena-green/50 transition-colors duration-300 relative flex flex-col items-start hover:shadow-2xl hover:shadow-arena-green/10"
                        >
                            {/* Step Number Decorative */}
                            <div className="absolute top-8 right-10 text-7xl font-black text-white/[0.03] group-hover:text-arena-green/[0.05] transition-colors pointer-events-none">
                                0{idx + 1}
                            </div>

                            <div className="w-20 h-20 bg-arena-green/10 rounded-3xl flex items-center justify-center text-arena-green mb-10 group-hover:scale-110 group-hover:bg-arena-green group-hover:text-white transition-all duration-500 shadow-lg shadow-arena-green/5">
                                {React.cloneElement(step.icon, { className: 'w-10 h-10' })}
                            </div>

                            <h4 className="mb-4 text-2xl font-black text-white group-hover:text-arena-green transition-colors uppercase tracking-tight">
                                {step.title}
                            </h4>
                            <p className="text-white/40 leading-relaxed text-base group-hover:text-white/70 transition-colors">
                                {step.description}
                            </p>

                            {/* Connecting line for desktop */}
                            {idx < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-arena-green/30 to-transparent z-20"></div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
