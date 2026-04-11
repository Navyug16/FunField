import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-8 py-3.5 rounded-full uppercase font-bold text-sm tracking-wider transition-colors duration-300 active:scale-95 text-center inline-flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group border-2";
    const variants = {
        primary: "bg-arena-orange border-arena-orange text-white hover:bg-transparent hover:text-arena-orange shadow-xl shadow-arena-orange/20",
        secondary: "border-arena-navy text-arena-navy hover:bg-arena-navy hover:text-white shadow-lg",
        outline: "border-white/30 text-white hover:bg-white hover:text-arena-navy backdrop-blur-sm",
        ghost: "border-transparent text-arena-green hover:bg-arena-green/10"
    };

    return (
        <motion.button
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </motion.button>
    );
};

export default Button;
