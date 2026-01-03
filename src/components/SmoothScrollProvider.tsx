"use client";

import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

// Register plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollProviderProps {
    children: ReactNode;
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Simple smooth scroll using CSS
        document.documentElement.style.scrollBehavior = 'smooth';

        // Refresh ScrollTrigger on resize
        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener('resize', handleResize);

        // Refresh on load
        ScrollTrigger.refresh();

        return () => {
            document.documentElement.style.scrollBehavior = '';
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div ref={wrapperRef} className="smooth-scroll-wrapper">
            <div ref={contentRef} className="smooth-scroll-content">
                {children}
            </div>
        </div>
    );
}
