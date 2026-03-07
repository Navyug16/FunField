import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import Button from './ui/Button';

const ContactForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        email: '',
        service: 'Box Cricket',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would send this to Firebase/Backend
        console.log('Form Data Submitted:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (submitted) {
        return (
            <div className="bg-arena-green/10 border border-arena-green/20 p-12 rounded-2xl text-center">
                <div className="w-20 h-20 bg-arena-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-arena-green/20">
                    <CheckCircle className="text-white w-10 h-10" />
                </div>
                <h3 className="text-2xl font-headings font-bold text-white mb-4 uppercase tracking-tight">Inquiry Received!</h3>
                <p className="text-white/70 max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. Our engineering team will contact you on WhatsApp/Email within 24 hours for your site assessment.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white/10 backdrop-blur-xl p-8 md:p-10 pb-12 rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-arena-green/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-arena-orange/10 rounded-full blur-3xl"></div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-arena-green mb-2 ml-1">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-arena-green focus:bg-white/10 transition-all placeholder:text-white/20"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-arena-green mb-2 ml-1">WhatsApp Number</label>
                    <input
                        type="tel"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="+91 70160XXXXX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-arena-green focus:bg-white/10 transition-all placeholder:text-white/20"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-arena-green mb-2 ml-1">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-arena-green focus:bg-white/10 transition-all placeholder:text-white/20"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-arena-green mb-2 ml-1">Service Type</label>
                    <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-arena-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-arena-green text-white transition-all appearance-none cursor-pointer"
                    >
                        <option>Box Cricket</option>
                        <option>Pickleball</option>
                        <option>Tennis</option>
                        <option>Basketball</option>
                        <option>Football</option>
                        <option>Safety Netting</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-arena-green mb-2 ml-1">Project Details (Area, Location)</label>
                <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="E.g. 5000 sq ft area in Ahmedabad, looking for turnkey installation."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-arena-green focus:bg-white/10 transition-all placeholder:text-white/20 resize-none"
                ></textarea>
            </div>

            <Button variant="primary" type="submit" className="w-full py-4 rounded-xl flex items-center justify-center gap-3">
                <Send className="w-5 h-5" />
                GET FREE TECHNICAL QUOTE
            </Button>

            <p className="text-center text-[10px] uppercase tracking-widest text-white/30 px-4">
                By submitting, you agree to our <a href="/privacy-policy" className="underline hover:text-arena-green transition-colors">Privacy Policy</a>
            </p>
        </form>
    );
};

export default ContactForm;
