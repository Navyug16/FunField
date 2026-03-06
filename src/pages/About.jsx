import React from 'react';
import Heading from '../components/ui/Heading';

import { Helmet } from 'react-helmet-async';

const About = () => {
    return (
        <div className="section-container pt-32">
            <Helmet>
                <title>About FunField | Expert Sports Infrastructure Engineers</title>
                <meta name="description" content="Learn about FunField's mission to provide professional-grade sports facilities including box cricket, pickleball, and synthetic turf." />
                <meta name="keywords" content="sports infrastructure mission, about funfield, sports arena engineers" />
            </Helmet>
            <Heading level={1} className="mb-8">About Funfield</Heading>
            <p className="text-xl text-arena-grey-light mb-12 max-w-3xl">
                Funfield is a leading provider of engineered sports infrastructure, specializing in high-performance box cricket and pickleball court installations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <Heading level={3} className="mb-4 text-arena-orange">Our Mission</Heading>
                    <p className="leading-relaxed">
                        To bring professional-grade sports facilities to every community, ensuring safety, durability, and a premium playing experience through superior engineering.
                    </p>
                </div>
                <div>
                    <Heading level={3} className="mb-4 text-arena-green">Our Vision</Heading>
                    <p className="leading-relaxed">
                        To become the national standard for sports infrastructure, recognized for our commitment to quality and innovation in every zip code we serve.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
