import React from 'react';
import { Link } from 'react-router-dom';
import { Send, MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import Button from './ui/Button';
import Heading from './ui/Heading';

const Footer = () => {
    return (
        <footer className="bg-arena-navy text-white pt-16 pb-0 overflow-hidden relative border-t border-white/5">
            {/* Top Branding Section */}
            <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-6 border-b border-white/10 pb-12">
                <div className="max-w-xl">
                    <Heading level={2} light className="text-3xl md:text-4xl lg:text-5xl font-black mb-2 tracking-tighter leading-none uppercase">
                        Future Sports, <br />
                        <span className="text-arena-green">Engineered Today.</span>
                    </Heading>
                </div>
                <div className="text-white/60 text-right text-sm md:text-base max-w-xs font-medium uppercase tracking-widest hidden md:block">
                    India's First Premium Sports <br /> Infrastructure Ecosystem.
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10 pb-16">
                <div className="lg:col-span-1">
                    <Heading level={5} light className="mb-8 uppercase tracking-widest text-white/50">Company</Heading>
                    <Link to="/">
                        <Heading level={3} light className="mb-6 tracking-tighter font-black uppercase hover:text-arena-green transition-colors">Funfield</Heading>
                    </Link>
                    <p className="text-white/60 leading-relaxed mb-6">
                        Providing turnkey engineered solutions for sports infrastructure excellence across India.
                    </p>
                    <div className="flex space-x-4 opacity-60">
                        <Link to="#" className="hover:text-arena-green transition-colors"><Instagram size={20} /></Link>
                        <Link to="#" className="hover:text-arena-green transition-colors"><Facebook size={20} /></Link>
                        <Link to="#" className="hover:text-arena-green transition-colors"><Twitter size={20} /></Link>
                        <Link to="#" className="hover:text-arena-green transition-colors"><Linkedin size={20} /></Link>
                    </div>
                </div>

                <div>
                    <Heading level={5} light className="mb-8 uppercase tracking-widest text-white/50">Contact Us</Heading>
                    <ul className="space-y-4 text-white/70">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-arena-green flex-shrink-0 mt-0.5" />
                            <span className="text-sm">123 Arena Business Park, <br />Ahmedabad, Gujarat</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-arena-green flex-shrink-0" />
                            <span className="text-sm">+91 7016055780</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-arena-green flex-shrink-0" />
                            <span className="text-sm">funfieldsupport@gmail.com</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <Heading level={5} light className="mb-8 uppercase tracking-widest text-white/50">Quick Links</Heading>
                    <ul className="space-y-3 text-white/70">
                        <li><Link to="/about" className="hover:text-arena-green transition-colors text-sm">About Funfield</Link></li>
                        <li><Link to="/services" className="hover:text-arena-green transition-colors text-sm">Our Services</Link></li>
                        <li><Link to="/blog" className="hover:text-arena-green transition-colors text-sm">Latest Blog</Link></li>
                        <li><Link to="/specifications" className="hover:text-arena-green transition-colors text-sm">Technical Specs</Link></li>
                    </ul>
                </div>

                <div>
                    <Heading level={5} light className="mb-8 uppercase tracking-widest text-white/50">Newsletter</Heading>
                    <p className="text-white/60 mb-6 text-sm">Stay updated with our latest installations and engineering breakthroughs.</p>
                    <div className="flex flex-col gap-0 overflow-hidden rounded-xl border border-white/10 group focus-within:border-arena-green/50 transition-all shadow-2xl shadow-black/20">
                        <input
                            type="text"
                            placeholder="Your Email"
                            className="bg-white/5 px-4 py-4 w-full focus:outline-none bg-arena-navy-light/30 transition-all hover:bg-white/10 placeholder:text-white/20 text-sm"
                        />
                        <button className="bg-arena-orange hover:bg-arena-orange/90 text-white py-4 w-full flex items-center justify-center gap-3 font-bold uppercase tracking-widest transition-all active:scale-95 group">
                            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            SUBSCRIBE
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar Styling inspired by SolidTwin */}
            <div className="border-t border-white/5 bg-arena-navy relative z-10">
                <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-center border-b border-white/5">
                    <Link to="/privacy-policy" className="text-white/60 hover:text-arena-green transition-colors text-xs font-semibold uppercase tracking-widest text-center md:text-left">Privacy Policy</Link>
                    <Link to="/terms-of-service" className="text-white/60 hover:text-arena-green transition-colors text-xs font-semibold uppercase tracking-widest text-center md:text-left">Terms of Service</Link>
                    <Link to="#" className="text-white/60 hover:text-arena-green transition-colors text-xs font-semibold uppercase tracking-widest text-center md:text-left">Security Settings</Link>
                    <Link to="#" className="text-white/60 hover:text-arena-green transition-colors text-xs font-semibold uppercase tracking-widest text-center md:text-left">Cookie Preferences</Link>
                </div>
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <p className="text-white/20 text-[10px] tracking-[0.2em] font-black uppercase w-full text-center">
                        &copy; {new Date().getFullYear()} Funfield. All Rights Reserved.
                    </p>
                </div>
            </div>

            {/* GIANT Background Branding as seen in the SolidTwin image */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.03] select-none scale-150 md:scale-100">
                <h2 className="text-[25rem] font-black uppercase tracking-tighter leading-none whitespace-nowrap">
                    Funfield
                </h2>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-arena-navy to-transparent pointer-events-none z-0"></div>
        </footer>
    );
};

export default Footer;
