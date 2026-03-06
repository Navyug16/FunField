import React from 'react';
import { Helmet } from 'react-helmet-async';
import Heading from '../components/ui/Heading';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
    return (
        <div className="bg-arena-navy min-h-screen text-white pt-32 pb-20">
            <Helmet>
                <title>Privacy Policy | FunField - Sports Infrastructure Experts</title>
                <meta name="description" content="Read FunField's privacy policy to understand how we collect, use, and protect your information when using our sports infrastructure services." />
            </Helmet>

            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Heading level={1} light className="mb-4 text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                        Privacy Policy
                    </Heading>
                    <p className="text-arena-green font-bold mb-12 uppercase tracking-widest text-sm">Effective Date: March 06, 2026</p>

                    <div className="prose prose-invert prose-lg max-w-none text-white/70 leading-relaxed space-y-10">
                        <section>
                            <p>
                                At FunField, we are committed to protecting the privacy of our clients, developers, and township partners. This Privacy Policy explains how we collect, use, and protect your information when you visit our website (fun-field.vercel.app) and use our services.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">1. Information We Collect</Heading>
                            <p className="mb-4">We collect information that you voluntarily provide to us when you request a site survey or a technical quote:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Identity Data:</strong> Full Name, Company Name, or Housing Society Name.</li>
                                <li><strong>Contact Data:</strong> WhatsApp Number, Phone Number, and Email Address.</li>
                                <li><strong>Project Data:</strong> Estimated area (Sq. Ft.), preferred sports (Box Cricket, Pickleball, etc.), and project location.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">2. How We Use Your Information</Heading>
                            <p className="mb-4">We use the collected data strictly for professional business purposes:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>To provide accurate technical quotes and site feasibility reports.</li>
                                <li>To schedule on-site visits for structural measurements.</li>
                                <li>To send updates regarding your 1-Year Performance Shield maintenance.</li>
                                <li>To improve our website performance through anonymous analytics.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">3. Data Storage and Security</Heading>
                            <p className="mb-4">As a technology-driven infrastructure provider, we prioritize your data security:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Storage:</strong> Your inquiry data is securely stored in Firebase Firestore (Google Cloud).</li>
                                <li><strong>Encryption:</strong> We use 256-bit SSL encryption via Vercel to ensure all data transmitted between your browser and our server is protected.</li>
                                <li><strong>Access Control:</strong> Only authorized FunField administrators have access to your project inquiries.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">4. Third-Party Sharing</Heading>
                            <p>
                                We do not sell, rent, or trade your personal information to third-party marketing agencies. We only share data with service providers (like Firebase) necessary to operate our digital platform, all of whom are compliant with global security standards.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">5. Cookies and Tracking</Heading>
                            <p>
                                We use essential cookies to ensure our contact forms function correctly. We also use Firebase Analytics to understand which sports infrastructure services are most in demand. You can choose to disable cookies in your browser settings, though this may affect your ability to submit quote requests.
                            </p>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">6. Your Rights</Heading>
                            <p className="mb-4">Under applicable data protection laws, you have the right to:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Request access to the project data we have stored for you.</li>
                                <li>Request the correction or deletion of your contact information.</li>
                                <li>Opt-out of any future service maintenance reminders.</li>
                            </ul>
                        </section>

                        <section>
                            <Heading level={3} light className="text-arena-green mb-4 uppercase">7. Contact Us</Heading>
                            <p className="mb-4">If you have any questions about this Privacy Policy or how your data is handled, please contact us:</p>
                            <ul className="list-none space-y-2">
                                <li><strong>Email:</strong> funfieldsupport@gmail.com</li>
                                <li><strong>WhatsApp:</strong> +91 7016055780</li>
                                <li><strong>Website:</strong> fun-field.vercel.app</li>
                            </ul>
                        </section>

                        <p className="pt-8 border-t border-white/10 text-sm italic opacity-50">
                            By using our website, you hereby consent to our Privacy Policy and agree to its terms.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
