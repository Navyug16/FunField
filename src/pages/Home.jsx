import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Advantage from '../components/Advantage';
import Process from '../components/Process';
import LatestBlogs from '../components/LatestBlogs';
import Heading from '../components/ui/Heading';
import ContactForm from '../components/ContactForm';
import Testimonials from '../components/Testimonials';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>FunField | Premium Sports Infrastructure Solutions</title>
                <meta name="description" content="FunField provides turnkey engineered solutions for all your sports infrastructure needs, from box cricket to professional pickleball courts." />
                <meta name="keywords" content="sports infrastructure, box cricket construction, pickleball court, synthetic turf, sports arena design" />
            </Helmet>
            <Hero />
            <div className="bg-gradient-to-b from-white to-[#F8F9FA]">
                <Services />
            </div>
            <BeforeAfterSlider />
            <div className="bg-gradient-to-b from-[#F8F9FA] to-[#E9ECEF]">
                <Testimonials />
            </div>
            <Advantage />
            <Process />
            <LatestBlogs />
            <div className="bg-gradient-to-b from-[#0A0F1A] via-arena-navy to-[#0D1321] py-16 relative overflow-hidden">
                <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block px-4 py-2 bg-arena-green/10 border border-arena-green/20 rounded-full mb-6">
                            <span className="text-arena-green text-xs font-bold uppercase tracking-widest">Get Started Today</span>
                        </div>
                        <Heading level={2} light className="mb-6 text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter !leading-tight">
                            Ready to Build <br />
                            <span className="text-arena-green">Your Arena?</span>
                        </Heading>
                        <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-md">
                            Get a customized technical quote and site feasibility report within 24 hours. Join 100+ successful sports installations across India.
                        </p>

                        <div className="grid grid-cols-2 gap-8 max-w-sm pt-8 border-t border-white/5">
                            <div>
                                <h4 className="text-3xl font-black text-white mb-1 tracking-tighter">500+</h4>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Projects Done</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-black text-white mb-1 tracking-tighter">15+</h4>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Active Cities</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
