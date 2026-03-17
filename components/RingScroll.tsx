'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';

const FRAME_COUNT = 240;

// Helper to generate image path
const getImagePath = (index: number) => {
    const paddedIndex = String(index).padStart(3, '0');
    return `/Frames-ring/ezgif-frame-${paddedIndex}.jpg`;
};

export default function RingScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

    // Scroll progress for the entire 400vh container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Smooth out the scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map scroll (0-1) to frame index (1-240)
    const frameIndex = useTransform(smoothProgress, [0, 1], [1, FRAME_COUNT]);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                img.src = getImagePath(i);
                await new Promise((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                        resolve(null);
                    };
                    img.onerror = () => {
                        console.warn(`Failed to load frame ${i}`);
                        resolve(null);
                    };
                });
                imgArray[i] = img;
            }
            setImages(imgArray);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Draw to canvas
    useEffect(() => {
        const render = (val: number) => {
            const canvas = canvasRef.current;
            if (!canvas || !isLoaded || images.length === 0) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Current frame index
            const index = Math.min(
                FRAME_COUNT,
                Math.max(1, Math.round(val))
            );

            const img = images[index];
            if (img) {
                const canvasAspect = canvas.width / canvas.height;
                const imgAspect = img.width / img.height;

                let drawWidth = canvas.width;
                let drawHeight = canvas.height;
                let offsetX = 0;
                let offsetY = 0;

                // Cover/Contain logic - Using Contain to see full ring details
                if (canvasAspect > imgAspect) {
                    drawHeight = canvas.height;
                    drawWidth = drawHeight * imgAspect;
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                } else {
                    drawWidth = canvas.width;
                    drawHeight = drawWidth / imgAspect;
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                }

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }
        };

        const unsubscribe = frameIndex.on('change', (latest) => {
            requestAnimationFrame(() => render(latest));
        });

        render(frameIndex.get());

        return () => unsubscribe();
    }, [frameIndex, isLoaded, images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                // Ignore DPR for performance or keep it? Keeping it for quality as requested.
                // If it lags on 240 frames, we might need to optimize.
                const dpr = window.devicePixelRatio || 1;
                canvasRef.current.width = window.innerWidth * dpr;
                canvasRef.current.height = window.innerHeight * dpr;

                canvasRef.current.style.width = `${window.innerWidth}px`;
                canvasRef.current.style.height = `${window.innerHeight}px`;

                setWindowSize({ width: window.innerWidth, height: window.innerHeight });

                // Force re-render
                const currentVal = frameIndex.get();
                frameIndex.set(currentVal);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, [frameIndex]);


    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#000000] w-full">
            {/* Loading Spinner */}
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] text-sky-200">
                    <div className="w-16 h-16 border-4 border-sky-500/20 border-t-sky-400 rounded-full animate-spin mb-4"></div>
                    <p className="font-mono text-sm tracking-widest text-sky-400/60">FORGING RING {loadingProgress}%</p>
                </div>
            )}

            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full object-contain relative z-0"
                />
                {/* Cinematic Overlays */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_60%,rgba(0,0,0,0.9)_100%)]" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 z-10 pointer-events-none bg-gradient-to-t from-[#000000] via-transparent to-transparent" />
            </div>

            {/* Content Sections - Using Scroll Triggered Slides */}

            {/* 0% - Intro */}
            <Section top="0vh" align="center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-6xl md:text-9xl font-serif text-sky-100 mb-2">The Abyss</h1>
                    <p className="text-xl text-sky-300/50 tracking-[0.2em] uppercase">Blueprint to Reality</p>
                </motion.div>
            </Section>

            {/* 20% - Slide Right */}
            <Section top="100vh" align="left">
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-lg"
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-sky-200 mb-4">Forged in Silence</h2>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        Born from the deepest trenches. Meticulously crafted from reclaimed marine-grade titanium,
                        every curve mimics the fluid dynamics of the open ocean.
                    </p>
                </motion.div>
            </Section>

            {/* 40% - Slide Left */}
            <Section top="200vh" align="right">
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-lg text-right"
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-sky-200 mb-4">Unbreakable Bond</h2>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        A symbol of your commitment not just to each other, but to the planet.
                        Indestructible, corrosion-resistant, and forever pure.
                    </p>
                </motion.div>
            </Section>

            {/* 60% - Slide Up */}
            <Section top="300vh" align="center">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-2xl"
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-sky-200 mb-4">100% Impact</h2>
                    <div className="grid grid-cols-2 gap-8 mt-8">
                        <div>
                            <span className="block text-4xl font-bold text-sky-400 mb-2">50%</span>
                            <span className="text-sm text-slate-500 uppercase tracking-widest">Proceeds to Coral Restoration</span>
                        </div>
                        <div>
                            <span className="block text-4xl font-bold text-sky-400 mb-2">ZERO</span>
                            <span className="text-sm text-slate-500 uppercase tracking-widest">New Mining Required</span>
                        </div>
                    </div>
                </motion.div>
            </Section>

            {/* 80-100% - CTA */}
            <Section top="400vh" align="center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1 }}
                >
                    <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">Wear the Promise.</h2>
                    <button className="px-10 py-5 bg-gradient-to-r from-sky-600 to-blue-700 text-white font-bold rounded-none hover:tracking-widest transition-all duration-500 uppercase text-sm tracking-wide">
                        Shop The Collection
                    </button>
                    <p className="mt-6 text-slate-500 text-xs uppercase tracking-widest">Limited Edition • Series 01</p>
                </motion.div>
            </Section>
        </div>
    );
}

function Section({
    children,
    top,
    align = "center",
    className = ""
}: {
    children: React.ReactNode,
    top: string,
    align?: "left" | "right" | "center",
    className?: string
}) {
    const alignmentClasses = {
        left: "justify-start pl-[10vw]",
        right: "justify-end pr-[10vw]",
        center: "justify-center"
    };

    return (
        <div className={`absolute w-full flex items-center ${alignmentClasses[align]} ${className}`}
            style={{
                top: top,
                height: '100vh',
                pointerEvents: 'none'
            }}
        >
            <div className="pointer-events-auto p-6">
                {children}
            </div>
        </div>
    );
}
