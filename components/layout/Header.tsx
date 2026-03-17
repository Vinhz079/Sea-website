'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { SECTION_IDS } from '@/lib/constants';
import { cn, scrollToSection } from '@/lib/utils';
import { Menu, X, Waves } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// ... imports
import { useRouter, usePathname } from 'next/navigation';

interface HeaderLink {
    label: string;
    id?: string;
    path?: string;
    isPage?: boolean;
}

const HEADER_LINKS: HeaderLink[] = [
    { label: 'Overview', id: SECTION_IDS.oceanAtAGlance },
    { label: 'Importance', id: SECTION_IDS.whyOceanMatters },
    { label: 'Marine Life', id: SECTION_IDS.lifeBeneathSurface },
    { label: 'Threats', id: SECTION_IDS.threatsToOcean },
    { label: 'Action', id: SECTION_IDS.whatCanWeDo },
    { label: 'Zenith X', path: '/zenith-x', isPage: true },
    { label: 'Ocean Ring', path: '/ring', isPage: true },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeTab, setActiveTab] = useState('');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (link: HeaderLink) => {
        if (link.isPage) {
            router.push(link.path!);
        } else {
            const sectionId = link.id;
            if (!sectionId) return;

            if (pathname !== '/') {
                router.push(`/?section=${sectionId}`);
            } else {
                scrollToSection(sectionId);
            }
        }
        setActiveTab(link.id || link.path || '');
        setIsMobileMenuOpen(false);
    };

    const handleHomeClick = () => {
        if (pathname !== '/') {
            router.push('/');
        } else {
            scrollToSection(SECTION_IDS.hero);
        }
        setActiveTab('');
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <motion.header
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4',
                    isScrolled
                        ? 'glass py-3'
                        : 'bg-transparent py-6'
                )}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="container mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={handleHomeClick}
                        className="relative z-50 group flex items-center gap-2"
                    >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center overflow-hidden shadow-lg border border-[rgba(255,255,255,0.2)]">
                            <Waves className="w-5 h-5 text-white" />
                            {/* Fallback graphic if no icon */}
                            <motion.div
                                className="absolute inset-0 bg-white opacity-20"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                        </div>
                        <span className={cn(
                            "font-headline font-bold text-xl tracking-wide transition-colors",
                            isScrolled ? "text-[var(--color-text-primary)]" : "text-white shadow-black drop-shadow-md"
                        )}>
                            SEA
                        </span>
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1 bg-[rgba(10,42,67,0.4)] backdrop-filter backdrop-blur-md p-1.5 rounded-full border border-[rgba(111,210,255,0.1)]">
                        {HEADER_LINKS.map((link) => (
                            <button
                                key={link.id || link.path}
                                onClick={() => handleNavClick(link)}
                                onMouseEnter={() => setActiveTab(link.id || link.path || '')}
                                onMouseLeave={() => setActiveTab('')}
                                className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 text-[var(--color-text-primary)] hover:text-white"
                            >
                                {activeTab === (link.id || link.path) && (
                                    <motion.div
                                        layoutId="bubble"
                                        className="absolute inset-0 z-[-1] bg-[var(--color-secondary)] rounded-full opacity-80"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        style={{
                                            boxShadow: '0 0 20px var(--glow-secondary)'
                                        }}
                                    />
                                )}
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <Button
                            onClick={() => handleNavClick({ label: 'Join Us', id: SECTION_IDS.joinMovement })}
                            variant="primary"
                            className={cn(
                                "py-2 px-6 text-sm",
                                !isScrolled && "bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] hover:bg-[var(--color-accent)] hover:text-[var(--color-primary)]"
                            )}
                        >
                            Join Us
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden z-50 text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-[var(--color-primary)] flex flex-col items-center justify-center space-y-8"
                    >
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] opacity-10 animate-[spin_60s_linear_infinite]"
                                style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 60%)' }} />
                        </div>

                        {HEADER_LINKS.map((link, index) => (
                            <motion.button
                                key={link.id || link.path}
                                onClick={() => handleNavClick(link)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                className="text-2xl font-headline text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors relative z-10"
                            >
                                {link.label}
                            </motion.button>
                        ))}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="relative z-10 mt-8"
                        >
                            <Button
                                onClick={() => handleNavClick({ label: 'Join the Movement', id: SECTION_IDS.joinMovement })}
                                variant="primary"
                                className="text-lg py-3 px-8"
                            >
                                Join the Movement
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
