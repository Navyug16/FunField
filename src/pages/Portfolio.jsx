import React from 'react';
import Heading from '../components/ui/Heading';

const Portfolio = () => {
    return (
        <div className="section-container pt-32">
            <Heading level={1} className="mb-8 text-center">Our Installations</Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="aspect-video bg-arena-navy/10 rounded-2xl overflow-hidden relative group">
                        <div className="absolute inset-0 flex items-center justify-center text-arena-navy opacity-30">
                            Image Placeholder {i}
                        </div>
                        <div className="absolute inset-0 bg-arena-orange/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xl font-bold">
                            View Project Details
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Portfolio;
