"use client";

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FloatingLines from './FloatingLines';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!contentRef.current || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Hero content fades subtly on scroll
            gsap.to(contentRef.current, {
                opacity: 0.2,
                scale: 0.98,
                y: -30,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative h-screen flex flex-col items-center justify-center px-4"
        >
            {/* Fixed Background - FloatingLines - Interactive */}
            <div className="fixed inset-0 z-0 pointer-events-auto">
                <FloatingLines
                    lineCount={7}
                    lineDistance={28.5}
                    interactive={true}
                    parallax={true}
                />
            </div>

            {/* Main Content - pointer-events-none allows background interaction */}
            <div
                ref={contentRef}
                className="relative z-10 text-center max-w-4xl mx-auto pointer-events-none select-none"
                style={{ willChange: 'transform, opacity' }}
            >
                {/* Available Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-700/50 mb-8">

                    <span className="text-xs font-semibold tracking-wider text-gray-300">
                        AVAILABLE FOR WORK
                    </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
                    <span className="metallic-text">Hi, I&apos;m </span>
                    <span className="metallic-text">Nagandla Sahithi Sritha</span>
                </h1>

                {/* Subtitle */}
                <p className="text-purple-100 text-xl md:text-2xl font-semibold mb-6">
                    AI + Full-Stack Developer
                </p>

                {/* Description */}
                <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
                    Building intelligent systems &amp; crafting beautiful web experiences.
                </p>

                {/* CTA Buttons - pointer-events-auto to make them clickable */}
                <div className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
                    <a
                        href="#projects"
                        className="btn-primary px-8 py-3.5 rounded-full text-white font-medium flex items-center gap-2"
                    >
                        View Projects
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                    <a
                        href="#contact"
                        className="btn-secondary px-8 py-3.5 rounded-full text-white font-medium flex items-center gap-2"
                    >
                        Contact Me
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
                <span className="text-xs text-gray-500 tracking-[0.3em] uppercase">Scroll</span>
                <svg className="scroll-indicator w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}
