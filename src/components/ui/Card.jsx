import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, ...props }) => {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -10, scale: 1.02 } : {}}
            transition={{ type: "spring", stiffness: 300 }}
            className={`glass-card ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
