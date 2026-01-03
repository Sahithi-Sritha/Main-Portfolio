"use client";

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from './BlurText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/Sahithi-Sritha",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        ),
        color: "hover:bg-slate-700",
        glow: "hover:shadow-slate-500/40"
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/sahithi-sritha-1z/",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
        color: "hover:bg-[#0077b5]",
        glow: "hover:shadow-blue-500/40"
    },
    {
        name: "Email",
        href: "mailto:sahithisritha01@gmail.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-8 w-8" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
        ),
        color: "hover:bg-rose-600",
        glow: "hover:shadow-rose-500/40"
    },
    {
        name: "Twitter",
        href: "https://twitter.com/sahithisritha",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
        color: "hover:bg-slate-800",
        glow: "hover:shadow-slate-400/40"
    },
];

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Section rises similar to other sections
            gsap.fromTo(
                sectionRef.current,
                { y: 80, opacity: 0.8 },
                {
                    y: 0,
                    opacity: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'top 70%',
                        scrub: true,
                    },
                }
            );

            // Animate the glowing container
            gsap.fromTo(
                containerRef.current,
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Animate social icons
            const icons = document.querySelectorAll('.contact-social-icon');
            icons.forEach((icon, index) => {
                gsap.fromTo(
                    icon,
                    { opacity: 0, y: 30, scale: 0.8 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.5,
                        delay: index * 0.1,
                        ease: 'back.out(1.7)',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="relative min-h-screen py-24 px-4 md:px-8 lg:px-16 -mt-20 flex flex-col items-center justify-center"
            style={{ willChange: 'transform' }}
        >
            {/* Background - Fades out towards bottom for majestic effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-cyan-900/12 to-cyan-900/5" />
            </div>

            {/* Section Header */}
            <div className="relative z-10 max-w-3xl mx-auto text-center mb-12">
                <BlurText
                    text="Connect With Me"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="text-4xl md:text-6xl font-bold text-white mb-4 justify-center"
                />
                <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-6">
                    Let&apos;s collaborate and build something amazing together. Feel free to reach out!
                </p>
                {/* Underline accent */}
                <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-500 mx-auto rounded-full" />
            </div>

            {/* Glowing Container */}
            <div
                ref={containerRef}
                className="relative z-10 w-full max-w-2xl"
            >
                <div
                    className="rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl overflow-hidden p-8 md:p-10 transition-all duration-500 hover:border-cyan-500/30"
                    style={{
                        boxShadow: '0 0 60px rgba(6, 182, 212, 0.15), 0 0 100px rgba(6, 182, 212, 0.08)'
                    }}
                >
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target={link.name !== "Email" ? "_blank" : undefined}
                                rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                                className="contact-social-icon flex flex-col items-center group"
                            >
                                <div
                                    className={`w-20 h-20 rounded-full bg-slate-800/80 border border-white/10 flex items-center justify-center text-white transition-all duration-300 ${link.color} ${link.glow} hover:shadow-lg hover:scale-110 hover:-translate-y-2 hover:border-white/20`}
                                >
                                    {link.icon}
                                </div>
                                <span className="mt-3 text-gray-400 text-sm font-medium group-hover:text-white transition-colors duration-300">
                                    {link.name}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-16 text-center">
                <p className="text-gray-500 text-sm">
                    © 2025 Nagandla Sahithi Sritha. Built with ❤️ using Next.js
                </p>
            </div>
        </section>
    );
}
