import React from 'react';
import { Helmet } from 'react-helmet-async';
import Heading from '../components/ui/Heading';
import { motion } from 'framer-motion';

const TermsOfService = () => {
    return (
        <div className="bg-arena-navy min-h-screen text-white pt-32 pb-20">
            <Helmet>
                <title>Terms of Service | FunField - Sports Infrastructure Solutions</title>
                <meta name="description" content="Read our terms of service to understand the conditions for using FunField's sports infrastructure design and installation services." />
            </Helmet>

            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Heading level={1} light className="mb-4 text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                        Terms of Service
                    </Heading>
                    <p className="text-arena-green font-bold mb-12 uppercase tracking-widest text-sm">Effective Date: March 06, 2026</p>

                    <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-10">
                        <section>
                            <p>
                                Welcome to FunField. By accessing our website (fun-field.vercel.app) or engaging our services for sports infrastructure installation, you agree to comply with and be bound by the following terms and conditions. Please read them carefully.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">1. Acceptance of Terms</Heading>
                            <p>
                                By requesting a site survey, accepting a technical quote, or using any part of our service, you agree to these Terms of Service. These terms constitute a legally binding agreement between you (the "Client") and FunField Infrastructure.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">2. Description of Service</Heading>
                            <p className="mb-4">FunField provides turnkey sports infrastructure solutions, including but not limited to the design, fabrication, and installation of:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Box Cricket Arenas</li>
                                <li>Pickleball and Tennis Courts</li>
                                <li>Basketball and Football Infrastructure</li>
                                <li>Multi-sport Society Netting and Safety Barriers</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">3. Site Surveys and Quotes</Heading>
                            <p className="mb-4"><strong>Preliminary Assessment:</strong> Initial site surveys are conducted to determine structural feasibility and safety requirements.</p>
                            <p><strong>Validity:</strong> Technical quotes provided by FunField are valid for 15 days from the date of issuance due to fluctuating raw material costs (steel and HDPE).</p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">4. Payment Terms</Heading>
                            <p className="mb-4">To maintain our high-quality fabrication standards, FunField operates on the following payment structure unless otherwise agreed in writing:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>50% Advance:</strong> Required to initiate raw material procurement and off-site steel fabrication.</li>
                                <li><strong>40% Delivery:</strong> Due upon the arrival of fabricated structural materials at the project site.</li>
                                <li><strong>10% Handover:</strong> Due immediately upon successful installation, safety audit, and net-tensioning.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">5. The 1-Year Performance Shield (Warranty)</Heading>
                            <p className="mb-4">Every standard FunField installation includes our signature 1-Year Performance Shield, which covers:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Structural Stability:</strong> Integrity of steel pipes and welded joints.</li>
                                <li><strong>Quarterly Maintenance:</strong> Scheduled visits every 3 months for professional net-tightening and tensioning.</li>
                                <li><strong>Material Defects:</strong> Manufacturing defects in the HDPE netting or anti-corrosive coating.</li>
                            </ul>
                            <p className="mt-4 italic"><strong>Exclusions:</strong> This warranty does not cover damage resulting from "Acts of God" (Cyclones, Earthquakes, Floods), intentional vandalism, unauthorized modifications by the society/client, or use of the facility for non-sporting activities.</p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">6. Client Responsibilities</Heading>
                            <p className="mb-4">The Client is responsible for ensuring:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Lawful access to the site for our installation and maintenance teams.</li>
                                <li>Necessary permissions from local authorities or society committees are obtained.</li>
                                <li>The installation area is cleared of debris or obstructions prior to the scheduled start date.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">7. Limitation of Liability</Heading>
                            <p>
                                FunField shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use the sports facility. While we prioritize "Safety First" design (rounded edges and secure fastening), the inherent risks of sports activities remain the responsibility of the players and the facility management.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">8. Governing Law</Heading>
                            <p>
                                These terms are governed by and construed in accordance with the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts in Ahmedabad, Gujarat.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">9. Changes to Terms</Heading>
                            <p>
                                FunField reserves the right to update these Terms of Service at any time. Significant changes will be communicated via our website or directly to active clients.
                            </p>
                        </section>

                        <section className="pt-8 border-t border-white/10">
                            <Heading level={3} light className="text-arena-green mb-4 uppercase font-bold">Contact Information</Heading>
                            <p className="mb-4">For any queries regarding these terms, please reach out to us:</p>
                            <ul className="list-none space-y-2">
                                <li><strong>Email:</strong> funfieldsupport@gmail.com</li>
                                <li><strong>Website:</strong> fun-field.vercel.app</li>
                            </ul>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default TermsOfService;
