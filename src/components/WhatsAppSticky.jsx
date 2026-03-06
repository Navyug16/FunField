import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppSticky = () => {
    return (
        <motion.a
            href="https://wa.me/917016055780"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-6 bg-arena-green text-white p-4 rounded-full shadow-2xl z-[100] flex items-center justify-center"
            aria-label="Contact on WhatsApp"
        >
            <MessageCircle className="w-8 h-8 fill-current" />
        </motion.a>
    );
};

export default WhatsAppSticky;
