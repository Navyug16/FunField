import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Heading from './ui/Heading';

const testimonials = [
    {
        name: "Rajesh Mehta",
        role: "Sports Club Owner",
        content: "The engineering precision FunField brought to our box cricket arena was outstanding. The nets are still tight after a year.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Sanjay Shah",
        role: "Residential Committee",
        content: "We needed safety netting for our 12-story complex. FunField delivered industrial-grade strength with an aesthetic finish.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Amit Patel",
        role: "Pro Pickleball Player",
        content: "Best court surface in the city. The multi-layer cushioning is perfect for long championship matches.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Vikram Rathore",
        role: "Institutional Head",
        content: "The turnaround time for our multi-sport facility was impressive. Professional team and top-notch materials.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Anjali Gupta",
        role: "Club Manager",
        content: "FunField's attention to safety standards is what set them apart. Our members feel completely secure in the arena.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const handlePrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <section className="bg-white py-16 md:py-24 relative overflow-hidden">
            <div className="section-container">
                <div className="text-center mb-12 md:mb-16">
                    <Heading level={2} className="mb-4 text-3xl md:text-5xl font-black uppercase tracking-tighter">Engineer-Certified Success</Heading>
                    <div className="w-24 h-1.5 bg-arena-orange mx-auto rounded-full shadow-lg shadow-arena-orange/20"></div>
                </div>

                <div className="relative max-w-4xl mx-auto px-4 md:px-0">
                    <div className="relative overflow-visible">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -30 }}
                                transition={{ duration: 0.5, ease: "circOut" }}
                                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-arena-navy/5 relative border border-arena-navy/5 max-w-2xl mx-auto"
                            >
                                <Quote className="text-arena-green w-16 h-16 opacity-5 absolute top-10 right-12 select-none" />

                                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-8 text-center md:text-left">
                                    <div className="relative">
                                        <div className="absolute -inset-2 bg-gradient-to-tr from-arena-green to-arena-orange rounded-full blur-md opacity-20"></div>
                                        <img
                                            src={testimonials[currentIndex].image}
                                            alt={testimonials[currentIndex].name}
                                            className="w-20 h-20 rounded-full object-cover border-4 border-white relative z-10 shadow-lg"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-headings text-xl md:text-2xl font-black text-arena-navy mb-1">{testimonials[currentIndex].name}</h4>
                                        <p className="text-xs md:text-sm text-arena-green uppercase tracking-[0.25em] font-black">{testimonials[currentIndex].role}</p>
                                    </div>
                                </div>
                                <p className="text-arena-navy/70 text-lg md:text-xl italic leading-relaxed font-medium md:px-4 text-center md:text-left">
                                    "{testimonials[currentIndex].content}"
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 w-[calc(100%+140px)] -left-[70px] justify-between z-20 pointer-events-none">
                        <button
                            onClick={handlePrevious}
                            className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-arena-navy/5 flex items-center justify-center text-arena-navy hover:bg-arena-green hover:text-white transition-all cursor-pointer pointer-events-auto group active:scale-95"
                        >
                            <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-arena-navy/5 flex items-center justify-center text-arena-navy hover:bg-arena-green hover:text-white transition-all cursor-pointer pointer-events-auto group active:scale-95"
                        >
                            <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex lg:hidden justify-center gap-6 mt-12">
                        <button
                            onClick={handlePrevious}
                            className="w-12 h-12 rounded-full bg-white shadow-lg border border-arena-navy/5 flex items-center justify-center text-arena-navy active:scale-90"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="w-12 h-12 rounded-full bg-white shadow-lg border border-arena-navy/5 flex items-center justify-center text-arena-navy active:scale-90"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Dots indicator */}
                    <div className="flex justify-center gap-3 mt-10">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${currentIndex === idx ? 'w-10 bg-arena-orange' : 'w-2 bg-arena-navy/10 hover:bg-arena-navy/20'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
