import React, { useState, useRef, useEffect } from 'react';
import Heading from './ui/Heading';
import { Camera } from 'lucide-react';

const BeforeAfterSlider = () => {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef(null);

    const handleMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPos(percent);
    };

    const handleTouchMove = (e) => {
        if (!containerRef.current || !e.touches[0]) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPos(percent);
    };

    // Keep images aligned during resize
    const [containerWidth, setContainerWidth] = useState(0);
    useEffect(() => {
        if (containerRef.current) setContainerWidth(containerRef.current.clientWidth);
        const observer = new ResizeObserver(entries => {
            for (let entry of entries) {
                setContainerWidth(entry.contentRect.width);
            }
        });
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="py-24 bg-white relative overflow-hidden bg-grid">
            <div className="section-container relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <div className="inline-flex flex-row items-center justify-center gap-2 px-4 py-2 bg-arena-green/10 rounded-full text-arena-green font-bold text-xs uppercase tracking-widest mb-6 border border-arena-green/20">
                        <Camera className="w-4 h-4" /> Interactive Transformation
                    </div>
                    <Heading level={2} className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-arena-navy">
                        Raw Land to <br className="hidden md:block" />
                        <span className="text-arena-green">Premium Revenue Asset</span>
                    </Heading>
                    <p className="text-arena-grey font-medium text-lg leading-relaxed">
                        Watch how we transform barren construction sites into high-yielding, multi-sport township arenas within 45 days. Drag the slider to reveal the engineering transformation.
                    </p>
                </div>

                <div 
                    ref={containerRef}
                    className="relative w-full aspect-video md:aspect-[21/9] max-h-[600px] bg-gray-200 rounded-[32px] overflow-hidden cursor-ew-resize shadow-2xl select-none group border-8 border-white"
                    onMouseMove={handleMove}
                    onTouchMove={handleTouchMove}
                    onMouseDown={(e) => {
                        handleMove(e);
                        document.addEventListener('mousemove', handleMove);
                        document.addEventListener('mouseup', () => {
                            document.removeEventListener('mousemove', handleMove);
                        }, { once: true });
                    }}
                >
                    {/* After Image (Background) */}
                    <img 
                        src="https://images.unsplash.com/photo-1574629810360-7efbc1963bb6?q=80&w=2693&auto=format&fit=crop" 
                        alt="Completed premium sports arena at night" 
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                    />

                    {/* Before Image (Foreground, clipped) */}
                    <div 
                        className="absolute inset-0 overflow-hidden border-r-2 border-white/50" 
                        style={{ width: `${sliderPos}%` }}
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1541888086925-0c13bb1389ba?q=80&w=2670&auto=format&fit=crop" 
                            alt="Raw construction site with dirt and machines" 
                            className="absolute inset-0 h-full object-cover max-w-none pointer-events-none select-none filter blur-[1px] saturate-50"
                            style={{ width: containerWidth > 0 ? `${containerWidth}px` : '100vw' }}
                        />
                    </div>

                    {/* Slider Line & Handle */}
                    <div 
                        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.8)] z-20 pointer-events-none"
                        style={{ left: `calc(${sliderPos}% - 2px)` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-arena-orange">
                            <div className="flex gap-1 justify-center items-center w-full h-full">
                                <span className="w-1 h-3 rounded-full bg-arena-navy opacity-50"></span>
                                <span className="w-1 h-3 rounded-full bg-arena-navy opacity-50"></span>
                            </div>
                        </div>
                    </div>

                    {/* Labels */}
                    <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-widest z-10 pointer-events-none shadow-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">Before Build</div>
                    <div className="absolute top-6 right-6 bg-arena-green/90 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-widest z-10 pointer-events-none shadow-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">Operational Asset</div>
                </div>
            </div>
        </section>
    );
};

export default BeforeAfterSlider;
