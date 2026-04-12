import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, Star } from 'lucide-react';
import Button from './ui/Button';
import Heading from './ui/Heading';

const Hero = () => {
    // Smoother spring animations
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: "spring", stiffness: 300, damping: 24 }
        }
    };

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-arena-navy pt-20">
            {/* Background elements upgraded for smoother premium feel */}
            <div className="absolute inset-0 bg-gradient-to-br from-arena-navy via-arena-navy/80 to-transparent z-10 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center scale-105 motion-safe:animate-[pulse_10s_ease-in-out_infinite_alternate] opacity-60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-arena-navy via-transparent to-transparent z-10"></div>

            <div className="relative z-20 section-container text-center flex flex-col justify-center items-center flex-1 w-full mt-10">
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl flex flex-col items-center"
                >
                    <motion.div variants={itemVariants} className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                        <Star className="w-4 h-4 text-arena-orange fill-arena-orange" />
                        <span className="text-white/90 text-sm font-medium tracking-wide">Rated #1 for Sports Infrastructure in India</span>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Heading level={1} light className="mb-8 leading-[1.1] md:text-7xl lg:text-8xl">
                            Build Your <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-arena-green to-emerald-400">Legacy Arena</span>
                        </Heading>
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-2xl text-white/80 mb-10 max-w-2xl font-light leading-relaxed"
                    >
                        Maximize Asset Appreciation with Zero Structural Maintenance. Precision-engineered Box Cricket & Pickleball townships. Child-safe design with industrial compliance to guarantee reduced liability.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto"
                    >
                        <Link to="/contact">
                            <Button variant="primary" className="!px-10 !py-4 text-base w-full sm:w-auto">Request Site Survey</Button>
                        </Link>
                        <Link to="/specifications">
                            <Button variant="outline" className="!px-10 !py-4 text-base bg-white/5 w-full sm:w-auto">View Specifications</Button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Trust Banner - floating glassmorphism effect */}
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.8, stiffness: 200, damping: 20 }}
                className="relative z-30 w-full max-w-6xl mx-auto px-4 pb-12 mt-auto"
            >
                <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 md:p-8 flex flex-wrap justify-between items-center gap-8 shadow-2xl shadow-black/50">
                    <div className="flex items-center gap-4 group">
                        <div className="w-12 h-12 rounded-2xl bg-arena-green/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <ShieldCheck className="w-6 h-6 text-arena-green" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">1-Year Shield</p>
                            <p className="text-white/60 text-sm uppercase tracking-wider font-bold">Performance Included</p>
                        </div>
                    </div>
                    
                    <div className="hidden md:block w-px h-12 bg-white/10"></div>

                    <div className="flex items-center gap-4 group">
                        <div className="w-12 h-12 rounded-2xl bg-arena-orange/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Award className="w-6 h-6 text-arena-orange" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">24-Hour</p>
                            <p className="text-white/60 text-sm uppercase tracking-wider font-bold">Response Time</p>
                        </div>
                    </div>

                    <div className="hidden lg:block w-px h-12 bg-white/10"></div>

                    <div className="flex items-center gap-4 group w-full md:w-auto mt-4 md:mt-0">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Users className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">Proven ROI</p>
                            <p className="text-white/60 text-sm uppercase tracking-wider font-bold">Property Value</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
