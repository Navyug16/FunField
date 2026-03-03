import React from 'react';
import Heading from '../components/ui/Heading';
import Card from '../components/ui/Card';

const Specifications = () => {
    return (
        <div className="section-container pt-32">
            <Heading level={1} className="mb-8">Technical Specifications</Heading>
            <p className="text-xl text-arena-grey-light mb-12 max-w-3xl">
                We use only industrial-grade materials to ensure your sports arena lasts for years under extreme weather conditions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card>
                    <Heading level={4} className="mb-4">Structural Steel</Heading>
                    <ul className="space-y-2 text-arena-grey-light list-disc pl-5">
                        <li>Heavy-duty GI pipes (Class B/C)</li>
                        <li>Anti-corrosion powder coating</li>
                        <li>Precision TIG welding at joints</li>
                    </ul>
                </Card>
                <Card>
                    <Heading level={4} className="mb-4">Netting Technology</Heading>
                    <ul className="space-y-2 text-arena-grey-light list-disc pl-5">
                        <li>High-GSM HDPE UV-treated nets</li>
                        <li>Tensile strength: {'>'}150kg/strand</li>
                        <li>Mesh size optimized for small balls</li>
                    </ul>
                </Card>
                <Card>
                    <Heading level={4} className="mb-4">Turf & Flooring</Heading>
                    <ul className="space-y-2 text-arena-grey-light list-disc pl-5">
                        <li>FIFIA/ITF standard synthetic turf</li>
                        <li>Multi-layer drainage system</li>
                        <li>Shock-absorbing rubber padding</li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};

export default Specifications;
