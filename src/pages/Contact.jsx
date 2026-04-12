import React from 'react';
import { Helmet } from 'react-helmet-async';
import Heading from '../components/ui/Heading';
import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="bg-arena-navy min-h-screen text-white pt-32 pb-20">
            <Helmet>
                <title>Contact Us | FunField - Request a Site Survey</title>
                <meta name="description" content="Get in touch with FunField for professional sports infrastructure. Request a free site survey for box cricket, pickleball, and more." />
            </Helmet>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Heading level={1} light className="mb-6 text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                        Let's Engineering <br />
                        <span className="text-arena-green">Your Arena.</span>
                    </Heading>

                    <p className="text-white/60 text-lg mb-12 max-w-lg leading-relaxed">
                        Ready to transform your vacant plot or housing society?
                        Contact our technical team for a site measurement and feasibility report.
                    </p>

                    <div className="space-y-8 mb-12">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-arena-green/10 rounded-xl flex items-center justify-center flex-shrink-0 text-arena-green">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Our Headquarters</h4>
                                <p className="text-white/60">123 Arena Business Park, Ahmedabad, Gujarat</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-arena-green/10 rounded-xl flex items-center justify-center flex-shrink-0 text-arena-green">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-sm mb-1">WhatsApp & Call</h4>
                                <p className="text-white/60">+91 7016055780</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-arena-green/10 rounded-xl flex items-center justify-center flex-shrink-0 text-arena-green">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Support Email</h4>
                                <p className="text-white/60">funfieldsupport@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                        <div className="p-3 bg-arena-orange/20 rounded-full text-arena-orange">
                            <ShieldCheck size={32} />
                        </div>
                        <div>
                            <h4 className="font-bold text-white uppercase tracking-tight">1-Year Performance Shield</h4>
                            <p className="text-white/40 text-xs">Standard on every installation for total peace of mind.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="mb-8 p-6 bg-white/5 rounded-[24px] border border-white/10 flex flex-col gap-4 shadow-xl shadow-black/20">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-arena-green/20 rounded-xl">
                                <ShieldCheck className="w-6 h-6 text-arena-green" />
                            </div>
                            <h4 className="font-black text-lg uppercase tracking-tight text-white">Engineering Quality Guarantee</h4>
                        </div>
                        <ul className="space-y-3 text-sm font-medium text-white/80">
                            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-arena-green shadow-[0_0_8px_rgba(76,175,80,0.8)]"></div> 1-Year Performance Shield included</li>
                            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-arena-green shadow-[0_0_8px_rgba(76,175,80,0.8)]"></div> 24-Hour Response Time</li>
                            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-arena-green shadow-[0_0_8px_rgba(76,175,80,0.8)]"></div> Proven Property Value ROI</li>
                        </ul>
                    </div>
                    <ContactForm />
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
