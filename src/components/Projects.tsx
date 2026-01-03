"use client";

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from './BlurText';
import Image from 'next/image';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// Project type labels with colors and backgrounds
const typeStyles: Record<string, { text: string; bg: string; border: string }> = {
    "Backend": { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30" },
    "Frontend": { text: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
    "Full-Stack": { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30" },
    "UI / Motion": { text: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
    "App": { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30" },
    "AI Health App": { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30" },
    "AI Platform": { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" },
};

// Projects data
const projects = [
    {
        id: 1,
        title: "Ovira",
        type: "AI Health App",
        description: "An AI-powered women's health platform that analyzes menstrual symptoms to detect early health risks and generate doctor-ready insights.",
        highlights: [
            "Symptom correlation using AI",
            "Personalized health risk assessment",
            "Privacy-first data handling"
        ],
        tags: ["Next.js", "Firebase", "Gemini API"],
        images: ["/projects/ovira-1.png", "/projects/ovira-2.png", "/projects/ovira-3.jpg"],
        link: "https://ovira-ai.vercel.app/",
        github: "https://github.com/Sahithi-Sritha/OVIRA"
    },
    {
        id: 2,
        title: "Animated Landing Page",
        type: "UI / Motion",
        description: "A high-performance animated landing page built with scroll-triggered interactions and optimized motion pipelines.",
        highlights: [
            "GSAP timelines & ScrollTrigger",
            "Smooth, GPU-optimized animations",
            "Cross-browser performance tuning"
        ],
        tags: ["HTML", "CSS", "JavaScript", "GSAP"],
        images: ["/projects/landing-1.png", "/projects/landing-2.png", "/projects/landing-3.png"],
        link: "https://sahithi-sritha.github.io/golf-website-1/",
        github: "https://github.com/Sahithi-Sritha/golf-website-1"
    },
    {
        id: 3,
        title: "AI-Powered Website Redesign",
        type: "UI/UX · Product",
        description: "A data-driven redesign for a Gen-Z beauty brand as part of an IIT Guwahati capstone project.",
        highlights: [
            "Feature prioritization using RICE & Kano frameworks",
            "Improved user flow and interaction clarity",
            "Developer-ready React prototypes"
        ],
        tags: ["UI/UX Design", "Product Strategy", "Figma"],
        images: ["/projects/redesign-1.png", "/projects/redesign-2.png", "/projects/redesign-3.png"],
        link: "https://preview--glow-guide-minimalist-15.lovable.app",
        github: "https://www.linkedin.com/posts/sahithi-sritha-1z_productmanagement-iitguwahati-productmatters-activity-7358836942387482624-ipHJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE8_jtIBTSPi8ycscieFyr8o0NnYvL7Fb1c"
    }
];

// Image Carousel Component - No padding, edge-to-edge images with arrow navigation
function ImageCarousel({ images }: { images: string[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-advance carousel every 7 seconds
    useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 7000);

        return () => clearInterval(interval);
    }, [images.length]);

    const goToPrevious = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const goToNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="relative h-[215px] bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group/carousel">
            {/* Images - No padding, edge-to-edge */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={images[currentIndex]}
                        alt={`Project image ${currentIndex + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows - Only show when multiple images */}
            {images.length > 1 && (
                <>
                    {/* Left Arrow */}
                    <button
                        onClick={goToPrevious}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:bg-black/80 hover:border-white/40 hover:scale-110 z-10"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Right Arrow */}
                    <button
                        onClick={goToNext}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:bg-black/80 hover:border-white/40 hover:scale-110 z-10"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Dot Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentIndex(index);
                                }}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-white w-6'
                                    : 'bg-white/40 hover:bg-white/60'
                                    }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Projects section shutter effect - rises from bottom
            gsap.fromTo(
                sectionRef.current,
                { y: 100, opacity: 0.8 },
                {
                    y: 0,
                    opacity: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'top 60%',
                        scrub: true,
                    },
                }
            );

            // Animate project cards
            const cards = document.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 60, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        delay: index * 0.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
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
            id="projects"
            className="relative min-h-screen py-24 pb-32 px-4 md:px-8 lg:px-16"
            style={{ willChange: 'transform' }}
        >
            {/* Top Edge Blend */}
            <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-black/50 to-transparent pointer-events-none z-0" />

            {/* Main Background - Consistent opacity for seamless transitions */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/85" />
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-cyan-900/15 to-cyan-900/10" />
            </div>

            {/* Ambient Glows */}
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Section Header */}
            <div className="relative z-10 max-w-6xl mx-auto mb-16">
                <BlurText
                    text="Things I've Built"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="text-4xl md:text-6xl font-bold text-white mb-6 justify-center"
                />
                <BlurText
                    text="I build scalable full-stack applications and AI-powered products that solve real problems."
                    delay={50}
                    animateBy="words"
                    direction="bottom"
                    className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto text-center justify-center"
                />
            </div>

            {/* Projects Grid - Larger cards with no padding on images */}
            <div ref={cardsRef} className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => {
                    const style = typeStyles[project.type] || { text: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/30' };

                    return (
                        <motion.div
                            key={project.id}
                            className="project-card group relative bg-slate-900/90 rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/40 transition-all duration-500 shadow-xl shadow-black/20 w-full max-w-[362px] mx-auto"
                            whileHover={{ y: -8, scale: 1.02 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            {/* Image Carousel - No padding, edge-to-edge */}
                            <ImageCarousel images={project.images} />

                            {/* Content Section - Compact */}
                            <div className="p-4">
                                {/* Title and Type Badge */}
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${style.text} ${style.bg} border ${style.border}`}>
                                        {project.type}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                                    {project.description}
                                </p>

                                {/* Highlights */}
                                {project.highlights && (
                                    <ul className="text-gray-400 text-xs mb-3 space-y-1">
                                        {project.highlights.map((highlight, index) => (
                                            <li key={index} className="flex items-start gap-1.5">
                                                <span className="text-cyan-500 mt-0.5">•</span>
                                                <span>{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-3">
                                    {project.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Links */}
                                <div className="flex gap-4 pt-1">
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            className="text-sm text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors font-medium"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            Live Demo
                                        </a>
                                    )}
                                    <a
                                        href={project.github}
                                        className="text-sm text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors font-medium"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                                        </svg>
                                        Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* View All Button */}
            <div className="relative z-10 flex justify-center mt-16">
                <motion.a
                    href="https://github.com/Sahithi-Sritha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 hover:border-cyan-500/50 transition-all duration-300 flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                >
                    View All Projects
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </motion.a>
            </div>
        </section>
    );
}
