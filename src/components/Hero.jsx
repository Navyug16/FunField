import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import Heading from './ui/Heading';

const Hero = () => {
    return (
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-arena-navy via-arena-navy/70 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center scale-105"></div>

            <div className="relative z-20 section-container text-center md:text-left flex flex-col justify-center h-full">
                <div className="max-w-3xl">
                    <Heading level={1} light className="mb-6 leading-[1.1]">
                        Industrial-Grade <br />
                        <span className="text-arena-green">Sports Infrastructure</span> <br />
                        for Modern Residencies.
                    </Heading>

                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-white/90 mb-8 max-w-2xl border-l-4 border-arena-orange pl-6 bg-white/5 backdrop-blur-sm py-4 rounded-r-lg"
                    >
                        One-stop solution for Box Cricket and Pickleball installations.
                        1-Year Warranty & Professional Maintenance included.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <Button variant="primary">Get Free Site Quote</Button>
                        <Button variant="outline">View Specifications</Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
