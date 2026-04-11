import React from 'react';
import Heading from '../components/ui/Heading';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
    const values = [
        { title: "Quality First", desc: "We use only premium materials tested for durability and performance." },
        { title: "Innovation", desc: "Constantly evolving our engineering methods to provide state-of-the-art facilities." },
        { title: "Integrity", desc: "Transparent pricing, honest timelines, and a commitment to our promises." },
        { title: "Passion", desc: "Driven by a love for sports and community development." }
    ];

    return (
        <div className="pt-32 pb-20">
            <Helmet>
                <title>About FunField | Expert Sports Infrastructure Engineers</title>
                <meta name="description" content="Learn about FunField's mission to provide professional-grade sports facilities including box cricket, pickleball, and synthetic turf." />
                <meta name="keywords" content="sports infrastructure mission, about funfield, sports arena engineers" />
            </Helmet>
            
            <div className="section-container">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <Heading level={1} className="mb-6">Building The Future Of Play</Heading>
                    <p className="text-xl text-arena-grey-light max-w-3xl mx-auto">
                        Funfield is a leading provider of engineered sports infrastructure, specializing in high-performance box cricket and pickleball court installations. We don't just build courts; we engineer premium athletic experiences.
                    </p>
                </motion.div>

                {/* Mission & Vision Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    <Card className="p-8 border-t-4 border-arena-orange">
                        <Heading level={3} className="mb-4 text-arena-orange">Our Mission</Heading>
                        <p className="leading-relaxed text-arena-grey-light">
                            To bring professional-grade sports facilities to every community, ensuring safety, durability, and a premium playing experience through superior engineering from the ground up.
                        </p>
                    </Card>
                    <Card className="p-8 border-t-4 border-arena-green">
                        <Heading level={3} className="mb-4 text-arena-green">Our Vision</Heading>
                        <p className="leading-relaxed text-arena-grey-light">
                            To become the national standard for sports infrastructure, recognized for our commitment to quality, aesthetic excellence, and continuous innovation in every zip code we serve.
                        </p>
                    </Card>
                </div>

                {/* Our Story / Expertise Section */}
                <div className="bg-arena-navy/40 rounded-3xl p-8 lg:p-12 mb-20 border border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-arena-orange/10 rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-arena-green/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Heading level={2} className="mb-6">The FunField Difference</Heading>
                            <p className="text-arena-grey-light mb-6 leading-relaxed">
                                Founded with a passion for cultivating active communities, FunField recognized a gap in the market: the lack of truly professional-grade local sports facilities. Most community courts were either prohibitively expensive or poorly engineered.
                            </p>
                            <p className="text-arena-grey-light mb-6 leading-relaxed">
                                We bridge that gap by applying commercial-grade engineering principles to local sports venues. From shock-absorbing shock pads to UV-resistant turf and marine-grade fencing, every component is rigorously tested.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                <div className="border-l-2 border-arena-orange pl-4">
                                    <h4 className="text-3xl font-bold text-white mb-2">50+</h4>
                                    <span className="text-arena-grey-light text-sm uppercase tracking-wider">Projects Completed</span>
                                </div>
                                <div className="border-l-2 border-arena-green pl-4">
                                    <h4 className="text-3xl font-bold text-white mb-2">100%</h4>
                                    <span className="text-arena-grey-light text-sm uppercase tracking-wider">Client Satisfaction</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-8 lg:mt-0">
                            {values.map((val, idx) => (
                                <Card key={idx} className="p-6 bg-white/5 border-white/10 flex flex-col justify-center">
                                    <h4 className="text-lg font-bold text-white mb-2">{val.title}</h4>
                                    <p className="text-sm text-arena-grey-light leading-relaxed">{val.desc}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <Heading level={2} className="mb-6">Ready to Build Your Arena?</Heading>
                    <p className="text-lg text-arena-grey-light mb-8 max-w-2xl mx-auto">
                        Partner with the experts to bring your vision to life. We handle everything from initial design and civil work to the final premium finish.
                    </p>
                    <Link to="/contact">
                        <Button variant="primary" className="px-10 py-4 text-lg border-none">
                            Get a Free Consultation
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
