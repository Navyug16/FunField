import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import Button from './ui/Button';

const Header = () => {
    return (
        <nav className="bg-arena-navy text-white py-4 px-6 sticky top-0 z-50 shadow-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-headings tracking-tighter text-white font-black uppercase hover:text-arena-green transition-colors">
                    Funfield
                </Link>
                <div className="hidden md:flex space-x-8 font-medium">
                    <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>About</NavLink>
                    <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Services</NavLink>
                    <NavLink to="/blog" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Blog</NavLink>
                    <NavLink to="/specifications" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Specifications</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'text-arena-green' : ''}`}>Contact</NavLink>
                </div>
                <Button variant="primary" className="py-2 px-6 text-sm">Site Survey</Button>
            </div>
        </nav>
    );
};

export default Header;
