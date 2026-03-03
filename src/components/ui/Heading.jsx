import React from 'react';
import { motion } from 'framer-motion';

const Heading = ({ children, level = 2, className = '', light = false, ...props }) => {
    const Tag = `h${level}`;
    const baseStyles = "font-headings tracking-tight";
    const colorStyles = light ? "text-white" : "text-arena-navy";

    const sizes = {
        1: "text-4xl md:text-6xl font-black",
        2: "text-3xl md:text-4xl font-bold",
        3: "text-2xl md:text-3xl font-bold",
        4: "text-xl md:text-2xl font-bold",
        5: "text-lg font-bold",
        6: "text-base font-bold"
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <Tag className={`${baseStyles} ${colorStyles} ${sizes[level]} ${className}`} {...props}>
                {children}
            </Tag>
        </motion.div>
    );
};

export default Heading;
