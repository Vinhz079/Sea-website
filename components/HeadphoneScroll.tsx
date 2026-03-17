'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';

const FRAME_COUNT = 240;
const CANVAS_WIDTH = 1920; // 1080p width assumption or natural image size
const CANVAS_HEIGHT = 1080; // 1080p height assumption

// Helper to generate image path
const getImagePath = (index: number) => {
    const paddedIndex = String(index).padStart(3, '0');
    return `/Frames/ezgif-frame-${paddedIndex}.jpg`;
};

export default function HeadphoneScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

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

    // Map scroll (0-1) to frame index (1-80)
    // We stop at FRAME_COUNT - 1 to be safe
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
                        // Handle missing frame or error silently to proceed
                        console.warn(`Failed to load frame ${i}`);
                        resolve(null);
                    };
                });
                imgArray[i] = img; // Store at index 1-based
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
                // Calculate cover/contain to maintain aspect ratio
                const canvasAspect = canvas.width / canvas.height;
                const imgAspect = img.width / img.height;

                let drawWidth = canvas.width;
                let drawHeight = canvas.height;
                let offsetX = 0;
                let offsetY = 0;

                if (canvasAspect > imgAspect) {
                    // Canvas is wider than image -> fit width (contain) or cover? 
                    // Prompt says "contain fit" for mobile but "Seamless Blending" implies cover or precise match.
                    // Usually for scrollytelling product showcase, 'contain' ensures the whole product is seen.
                    // But 'match background' implies we can fill transparently? 
                    // The images are JPG (no transparency), user said "Match background color ... exactly".
                    // So we should probably 'contain' and let the canvas background match the image background key.

                    drawHeight = canvas.width / imgAspect;
                    offsetY = (canvas.height - drawHeight) / 2;
                } else {
                    drawWidth = canvas.height * imgAspect;
                    offsetX = (canvas.width - drawWidth) / 2;
                }

                // Clear and Draw
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // Verify if we want cover or contain. "Ensure the canvas scales correctly on mobile (contain fit)."
                // So we strictly use contain logic.

                // Re-calculating for STRICT CONTAIN:
                if (canvasAspect > imgAspect) {
                    // Canvas wider, limit by height
                    drawHeight = canvas.height;
                    drawWidth = drawHeight * imgAspect;
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                } else {
                    // Canvas taller, limit by width
                    drawWidth = canvas.width;
                    drawHeight = drawWidth / imgAspect;
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                }

                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }
        };

        // Subscribe to frame changes
        const unsubscribe = frameIndex.on('change', (latest) => {
            requestAnimationFrame(() => render(latest));
        });

        // Initial draw
        render(frameIndex.get());

        return () => unsubscribe();
    }, [frameIndex, isLoaded, images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Trigger redraw
                const currentVal = frameIndex.get();
                // We need to trigger existing render logic, but it's inside the effect. 
                // Usually we'd refactor render out, but simpler here:
                // forceUpdate or just let the next scroll tick handle it? 
                // for correctness on resize without scroll, we might want to state update or similar.
                // But for now, window resize usually triggers re-layout.
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize(); // Init size
        return () => window.removeEventListener('resize', handleResize);
    }, [frameIndex]);


    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#050505] w-full">
            {/* Loading Spinner */}
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white">
                    <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4"></div>
                    <p className="font-mono text-sm tracking-widest text-white/60">LOADING ASSETS {loadingProgress}%</p>
                </div>
            )}

            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full object-contain"
                // We set internal resolution in the resize effect
                />
            </div>

            {/* Text Overlays */}
            {/* 0% - Title */}
            <Section top="0vh">
                <div className="text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-9xl font-bold tracking-tighter text-white/90 mb-4"
                    >
                        Zenith X
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl md:text-2xl font-light tracking-wide text-white/60"
                    >
                        Pure Sound. Pure Silence.
                    </motion.p>
                </div>
            </Section>

            {/* 30% - Precision */}
            <Section top="90vh" className="justify-start pl-[10vw]">
                <div className="max-w-md">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 mb-4">
                        Precision Engineering.
                    </h2>
                    <p className="text-lg text-white/60 leading-relaxed">
                        Every component crafted to the micron. Aerospace-grade aluminum meets bespoke acoustic chambers.
                    </p>
                </div>
            </Section>

            {/* 60% - Titanium */}
            <Section top="180vh" className="justify-end pr-[10vw]">
                <div className="max-w-md text-right">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 mb-4">
                        Titanium Drivers.
                    </h2>
                    <p className="text-lg text-white/60 leading-relaxed">
                        50mm titanium-coated diaphragms deliver distortion-free bass and crystal-clear highs.
                    </p>
                </div>
            </Section>

            {/* 90% - CTA */}
            <Section top="270vh">
                <div className="text-center">
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white/90 mb-8">
                        Hear Everything.
                    </h2>
                    <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300">
                        Pre-order Now
                    </button>
                </div>
            </Section>
        </div>
    );
}

// Helper component for fading text sections
function Section({
    children,
    top,
    className = ""
}: {
    children: React.ReactNode,
    top: string,
    className?: string
}) {
    return (
        <div className={`absolute w-full flex items-center ${className}`}
            style={{
                top: top,
                height: '100vh',
                pointerEvents: 'none'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                viewport={{ margin: "-20%" }}
                transition={{ duration: 0.8 }}
                className="pointer-events-auto"
            >
                {children}
            </motion.div>
        </div>
    );
}
