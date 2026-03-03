import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppSticky from './components/WhatsAppSticky';
import Home from './pages/Home';
import About from './pages/About';
import Specifications from './pages/Specifications';
import ServicesPage from './pages/ServicesPage';
import ServiceDetail from './pages/ServiceDetail';

const App = () => {
    return (
        <Router>
            <div className="min-h-screen selection:bg-arena-green selection:text-white flex flex-col">
                <Header />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/specifications" element={<Specifications />} />
                        <Route path="/services/:slug" element={<ServiceDetail />} />
                    </Routes>
                </main>
                <Footer />
                <WhatsAppSticky />
            </div>
        </Router>
    );
};

export default App;
