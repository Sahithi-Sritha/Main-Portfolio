"use client";

import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from './BlurText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// Skills data
const skills = [
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "shadcn/ui", icon: "https://avatars.githubusercontent.com/u/139895814?s=200&v=4" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "Google Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
];

export default function Skills() {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Skills section rises similar to projects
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

            // Animate skill icons
            const icons = document.querySelectorAll('.skill-icon');
            icons.forEach((icon, index) => {
                gsap.fromTo(
                    icon,
                    { opacity: 0, scale: 0.5, y: 30 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 0.5,
                        delay: index * 0.03,
                        ease: 'back.out(1.7)',
                        scrollTrigger: {
                            trigger: gridRef.current,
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
            id="skills"
            className="relative min-h-screen py-24 px-4 md:px-8 lg:px-16 -mt-20"
            style={{ willChange: 'transform' }}
        >
            {/* Background - Consistent opacity for seamless transitions */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/85" />
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-cyan-900/15 to-cyan-900/10" />
            </div>

            {/* Section Header */}
            <div className="relative z-10 max-w-4xl mx-auto mb-16 text-center">
                <BlurText
                    text="Technical Skills"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="text-4xl md:text-6xl font-bold text-white mb-4 justify-center"
                />
                <p className="text-gray-500 text-lg italic">Skills I have mastered yet</p>
            </div>

            {/* Skills Grid */}
            <div ref={gridRef} className="relative z-10 max-w-4xl mx-auto">
                <div className="flex justify-center gap-8 md:gap-10 mb-10 flex-wrap">
                    {skills.slice(0, 7).map((skill, index) => (
                        <SkillIcon key={index} skill={skill} />
                    ))}
                </div>
                <div className="flex justify-center gap-8 md:gap-10 mb-10 flex-wrap">
                    {skills.slice(7, 12).map((skill, index) => (
                        <SkillIcon key={index + 7} skill={skill} />
                    ))}
                </div>
                <div className="flex justify-center gap-8 md:gap-10 flex-wrap">
                    {skills.slice(12).map((skill, index) => (
                        <SkillIcon key={index + 12} skill={skill} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function SkillIcon({ skill }: { skill: { name: string; icon: string } }) {
    const needsInvert = ["Next.js", "shadcn/ui", "Vercel", "GitHub"].includes(skill.name);

    return (
        <motion.div
            className="skill-icon group relative"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center cursor-pointer hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-10 h-10 md:w-12 md:h-12 object-contain"
                    style={{ filter: needsInvert ? "invert(1)" : "none" }}
                />
            </div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                <div className="bg-slate-900/95 border border-white/10 px-3 py-1.5 rounded-lg whitespace-nowrap">
                    <span className="text-sm font-medium text-white">{skill.name}</span>
                </div>
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900/95 border-l border-t border-white/10 rotate-45" />
            </div>
        </motion.div>
    );
}
