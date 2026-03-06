import React from 'react';
import { Link } from 'react-router-dom';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import Button from './ui/Button';
import Heading from './ui/Heading';

const Footer = () => {
    return (
        <footer className="bg-arena-navy text-white py-16 border-t border-white/10">
            <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div className="lg:col-span-1">
                    <Link to="/">
                        <Heading level={3} light className="mb-6 tracking-tighter font-black uppercase hover:text-arena-green transition-colors">Funfield</Heading>
                    </Link>
                    <p className="text-white/60 leading-relaxed mb-6">
                        Providing turnkey engineered solutions for sports infrastructure excellence across India.
                    </p>
                    <div className="flex space-x-4">
                        {/* Social links placeholder */}
                    </div>
                </div>

                <div>
                    <Heading level={5} light className="mb-6">Contact Us</Heading>
                    <ul className="space-y-4 text-white/70">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-arena-green flex-shrink-0 mt-0.5" />
                            <span>123 Arena Business Park, <br />Ahmedabad, Gujarat</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-arena-green flex-shrink-0" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-arena-green flex-shrink-0" />
                            <span>contact@funfield.com</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <Heading level={5} light className="mb-6">Quick Links</Heading>
                    <ul className="space-y-3 text-white/70">
                        <li><Link to="/about" className="hover:text-arena-green transition-colors">About Funfield</Link></li>
                        <li><Link to="/services" className="hover:text-arena-green transition-colors">Our Services</Link></li>
                        <li><Link to="/blog" className="hover:text-arena-green transition-colors">Latest Blog</Link></li>
                        <li><Link to="/specifications" className="hover:text-arena-green transition-colors">Technical Specs</Link></li>
                    </ul>
                </div>

                <div>
                    <Heading level={5} light className="mb-6">Newsletter</Heading>
                    <p className="text-white/60 mb-6 text-sm">Stay updated with our latest installations and engineering breakthroughs.</p>
                    <div className="flex flex-col gap-3">
                        <input
                            type="text"
                            placeholder="Your Email"
                            className="bg-white/5 border border-white/20 rounded-lg px-4 py-3 w-full focus:outline-none focus:border-arena-green bg-arena-navy-light/30 transition-all hover:bg-white/10"
                        />
                        <Button variant="primary" className="flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" />
                            Subscribe
                        </Button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center">
                <p className="text-white/40 text-sm">
                    &copy; {new Date().getFullYear()} Funfield. Engineered for Excellence.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
