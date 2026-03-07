import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-arena-navy/80 backdrop-blur-md text-white py-4 px-6 sticky top-0 z-50 shadow-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-headings tracking-tighter text-white font-black uppercase hover:text-arena-green transition-colors">
                    Funfield
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 font-medium">
                    <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>About</NavLink>
                    <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Services</NavLink>
                    <NavLink to="/blog" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Blog</NavLink>
                    <NavLink to="/specifications" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Specifications</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Contact</NavLink>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="primary" className="hidden sm:block py-2 px-6 text-sm">Site Survey</Button>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-white hover:text-arena-green transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar Menu */}
            <div className={`fixed inset-0 bg-arena-navy/95 backdrop-blur-xl z-50 transition-transform duration-500 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full p-8">
                    <div className="flex justify-between items-center mb-16">
                        <Link to="/" className="text-2xl font-headings text-white font-black uppercase" onClick={() => setIsMenuOpen(false)}>Funfield</Link>
                        <button onClick={() => setIsMenuOpen(false)} className="text-white hover:text-arena-green"><X size={32} /></button>
                    </div>

                    <div className="flex flex-col space-y-8 text-3xl font-black uppercase tracking-tighter">
                        <NavLink to="/about" className="hover:text-arena-green transition-colors" onClick={() => setIsMenuOpen(false)}>About</NavLink>
                        <NavLink to="/services" className="hover:text-arena-green transition-colors" onClick={() => setIsMenuOpen(false)}>Services</NavLink>
                        <NavLink to="/blog" className="hover:text-arena-green transition-colors" onClick={() => setIsMenuOpen(false)}>Blog</NavLink>
                        <NavLink to="/specifications" className="hover:text-arena-green transition-colors" onClick={() => setIsMenuOpen(false)}>Specifications</NavLink>
                        <NavLink to="/contact" className="hover:text-arena-green transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
                    </div>

                    <div className="mt-auto">
                        <Button variant="primary" className="w-full py-5 text-lg rounded-2xl" onClick={() => setIsMenuOpen(false)}>Get Site Survey</Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
