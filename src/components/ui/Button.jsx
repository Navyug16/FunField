import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded uppercase font-bold transition-all active:scale-95 text-center inline-block cursor-pointer";
    const variants = {
        primary: "bg-arena-orange text-white hover:brightness-110 shadow-lg hover:shadow-arena-orange/20",
        secondary: "border-2 border-arena-navy text-arena-navy hover:bg-arena-navy hover:text-white",
        outline: "border-2 border-white text-white hover:bg-white hover:text-arena-navy",
        ghost: "text-arena-green hover:bg-arena-green/10"
    };

    return (
        <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
