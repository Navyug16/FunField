import React from 'react';
import Heading from '../components/ui/Heading';
import { motion } from 'framer-motion';

const Portfolio = () => {
    const residentialProjects = [
        { id: 1, img: "https://images.unsplash.com/photo-1542144582-1ba004ac6fc3?q=80&w=2070&auto=format&fit=crop", title: "Society Sports Hub" },
        { id: 2, img: "https://images.unsplash.com/photo-1554034483-04fda0d3507b?q=80&w=2070&auto=format&fit=crop", title: "Rooftop Integration" },
        { id: 3, img: "https://images.unsplash.com/photo-1518605368461-1fc4cb5f5ba3?q=80&w=2070&auto=format&fit=crop", title: "Township Arena" } // Drone shots / aerial views
    ];

    const megaProjects = [
        { id: 4, img: "https://images.unsplash.com/photo-1628102377286-9a2dfa0b3687?q=80&w=2070&auto=format&fit=crop", title: "National Sports Complex" }, // Architecture render aesthetic
        { id: 5, img: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?q=80&w=2070&auto=format&fit=crop", title: "Commercial Mega-Dome" }, 
        { id: 6, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2070&auto=format&fit=crop", title: "Elite Academy Framework" } 
    ];

    return (
        <div className="bg-gray-50 text-arena-navy min-h-screen">
            <div className="section-container pt-32 pb-24 bg-grid relative">
                <Heading level={1} className="mb-4 text-center text-4xl md:text-5xl font-black uppercase tracking-tighter text-arena-navy">Our <span className="text-arena-green">Installations</span></Heading>
                <p className="text-center text-arena-navy/70 mb-16 max-w-2xl mx-auto font-medium">Explore our meticulously engineered structures spanning across private societies and commercial estates.</p>

                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-1.5 h-8 bg-arena-green"></div>
                        <Heading level={3} className="text-2xl font-black uppercase tracking-tight text-arena-navy">Residential Sections <span className="text-sm font-medium normal-case text-arena-grey/60 ml-2">(Drone Shots)</span></Heading>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {residentialProjects.map(project => (
                            <motion.div whileHover={{ y: -10 }} key={project.id} className="aspect-video bg-arena-navy rounded-2xl overflow-hidden relative group shadow-xl border border-gray-200">
                                <img src={project.img} alt={project.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-arena-navy via-arena-navy/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h4 className="text-white font-bold text-xl uppercase tracking-wider">{project.title}</h4>
                                    <div className="w-0 h-1 bg-arena-green mt-2 group-hover:w-full transition-all duration-500"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-1.5 h-8 bg-arena-navy"></div>
                        <Heading level={3} className="text-2xl font-black uppercase tracking-tight text-arena-navy">Mega Projects <span className="text-sm font-medium normal-case text-arena-grey/60 ml-2">(High-End 3D Renders)</span></Heading>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {megaProjects.map(project => (
                            <motion.div whileHover={{ y: -10 }} key={project.id} className="aspect-video bg-arena-navy rounded-2xl overflow-hidden relative group shadow-2xl border-4 border-white">
                                <img src={project.img} alt={project.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter saturate-150" />
                                <div className="absolute inset-0 bg-gradient-to-t from-arena-navy via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                    <h4 className="text-white font-black text-xl uppercase tracking-tight">{project.title}</h4>
                                    <div className="w-10 h-10 rounded-full bg-arena-green flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
