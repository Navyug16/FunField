import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Heading from './ui/Heading';

const testimonials = [
    {
        name: "Rajesh Mehta",
        role: "Sports Club Owner",
        content: "Outstanding engineering precision. The box cricket arena nets are still tight after a year.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        rating: 5
    },
    {
        name: "Sanjay Shah",
        role: "Residential Committee",
        content: "Industrial-grade strength with an aesthetic finish for our 12-story complex safety netting.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        rating: 5
    },
    {
        name: "Amit Patel",
        role: "Pro Pickleball Player",
        content: "Best court surface in the city. The multi-layer cushioning is perfect for long matches.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        rating: 5
    },
    {
        name: "Vikram Rathore",
        role: "Institutional Head",
        content: "Impressive turnaround for our multi-sport facility. Professional team and top materials.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
        rating: 4
    },
    {
        name: "Anjali Gupta",
        role: "Club Manager",
        content: "Attention to safety standards is what set them apart. Our members feel completely secure.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
        rating: 5
    },
    {
        name: "Karan Singh",
        role: "Arena Developer",
        content: "FunField transformed our vision into a world-class facility. Highly recommended for turnkey solutions.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
        rating: 5
    }
];

const TestimonialCard = ({ testimonial, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white p-6 rounded-3xl shadow-lg border border-arena-navy/5 hover:border-arena-green/30 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
        >
            <Quote className="text-arena-green/5 w-12 h-12 absolute -top-2 -right-2 transform rotate-12 group-hover:text-arena-green/10 transition-colors" />

            <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-tr from-arena-green to-arena-orange rounded-full blur-sm opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-white relative z-10 shadow-sm"
                    />
                </div>
                <div>
                    <h4 className="font-headings text-sm font-black text-arena-navy mb-0.5 line-clamp-1">{testimonial.name}</h4>
                    <p className="text-[10px] text-arena-green uppercase tracking-[0.1em] font-bold line-clamp-1">{testimonial.role}</p>
                </div>
            </div>

            <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`w-3 h-3 ${i < testimonial.rating ? 'text-arena-orange fill-arena-orange' : 'text-gray-200'}`}
                    />
                ))}
            </div>

            <p className="text-arena-navy/70 text-sm italic leading-relaxed font-medium">
                "{testimonial.content}"
            </p>
        </motion.div>
    );
};

const Testimonials = () => {
    return (
        <section className="bg-white py-16 md:py-24 relative overflow-hidden">
            <div className="section-container">
                <div className="text-center mb-12 md:mb-16">
                    <Heading level={2} className="mb-4 text-3xl md:text-5xl font-black uppercase tracking-tighter">Engineer-Certified Success</Heading>
                    <div className="w-24 h-1.5 bg-arena-orange mx-auto rounded-full shadow-lg shadow-arena-orange/20"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <TestimonialCard key={idx} testimonial={testimonial} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
