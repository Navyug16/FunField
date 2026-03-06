import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Advantage from '../components/Advantage';

import { Helmet } from 'react-helmet-async';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>FunField | Premium Sports Infrastructure Solutions</title>
                <meta name="description" content="FunField provides turnkey engineered solutions for all your sports infrastructure needs, from box cricket to professional pickleball courts." />
                <meta name="keywords" content="sports infrastructure, box cricket construction, pickleball court, synthetic turf, sports arena design" />
            </Helmet>
            <Hero />
            <Services />
            <Advantage />
        </>
    );
};

export default Home;
