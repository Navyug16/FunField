import React from 'react';
import Heading from '../components/ui/Heading';
import Card from '../components/ui/Card';

const Specifications = () => {
    return (
        <div className="bg-gray-50 text-arena-navy min-h-screen">
            <div className="section-container pt-32 bg-grid relative pb-24">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-transparent to-gray-50/80 z-0 pointer-events-none"></div>
                <div className="relative z-10">
                    <Heading level={1} className="mb-6 text-4xl md:text-5xl font-black uppercase tracking-tighter text-arena-navy">Technical <span className="text-arena-green">Specifications</span></Heading>
                    <p className="text-xl text-arena-navy/70 mb-12 max-w-3xl font-medium leading-relaxed">
                        We use only industrial-grade materials to ensure your sports arena lasts for years under extreme weather conditions with zero structural maintenance.
                    </p>

                    <div className="overflow-x-auto bg-white rounded-[24px] shadow-2xl border border-gray-200">
                        <table className="min-w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-arena-navy text-white text-sm uppercase tracking-widest">
                                    <th className="p-6 font-black w-1/4">Component</th>
                                    <th className="p-6 font-black w-2/5 bg-arena-green text-arena-navy font-bold">FunField Industrial Grade</th>
                                    <th className="p-6 font-black w-1/3 border-l border-white/10 text-white/70">Standard Local Quality</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-arena-grey">
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-6 font-bold flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-arena-orange"></span>Structural Steel</td>
                                    <td className="p-6 font-bold text-arena-green-dark bg-arena-green/5">12-Gauge Heavy-duty GI pipes (Class B/C)</td>
                                    <td className="p-6 text-gray-500 border-l border-gray-100">Thin 18-Gauge local MS pipes</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-6 font-bold flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-arena-orange"></span>Netting Technology</td>
                                    <td className="p-6 font-bold text-arena-green-dark bg-arena-green/5">High-GSM HDPE UV-stabilized nets</td>
                                    <td className="p-6 text-gray-500 border-l border-gray-100">Basic nylon nets (Degrades in UV)</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-6 font-bold flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-arena-orange"></span>Welding & Joints</td>
                                    <td className="p-6 font-bold text-arena-green-dark bg-arena-green/5">Precision MIG-welded steel joints</td>
                                    <td className="p-6 text-gray-500 border-l border-gray-100">Standard arc welding (Prone to rust)</td>
                                </tr>
                                <tr className="hover:bg-gray-50 transition-colors">
                                    <td className="p-6 font-bold flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-arena-orange"></span>Turf & Flooring</td>
                                    <td className="p-6 font-bold text-arena-green-dark bg-arena-green/5">FIFIA/ITF standard synthetic turf + shock pad</td>
                                    <td className="p-6 text-gray-500 border-l border-gray-100">Basic landscape grass on concrete</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Specifications;
