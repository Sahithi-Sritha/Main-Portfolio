"use client";

import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from './BlurText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// Achievement type
interface AchievementData {
    icon: string | null;
    iconInvert?: boolean;
    isAward?: boolean;
    awardIcon?: string;
    isCommunity?: boolean;
    communityIcon?: string;
    date: string;
    dateEnd?: string | null;
    title: string;
    description: string;
}

// Achievement data
const achievements: AchievementData[] = [
    {
        icon: null,
        isAward: true,
        awardIcon: "🏆",
        date: "Top 635 Global",
        title: "IICPC",
        description: "International competitive programming contest. Ranked Top 635 globally in algorithmic problem-solving.",
    },
    {
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
        date: "Core Contributor",
        title: "GDG (Campus)",
        description: "Google Developer Groups, KL University. Organized and delivered hands-on API integration workshops. Mentored 40+ students on real-world developer tools.",
    },
    {
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
        date: "Core Member",
        title: "AWS Club",
        description: "KL University. Guided peers on cloud deployment fundamentals and Git workflows. Supported collaborative development across student projects.",
    },
    {
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
        date: "Top 50 Learner",
        title: "Google Gen AI Exchange",
        description: "Google-led AI learning program. Recognized among top performers. Earned 90+ skill badges across AI, Cloud, and DevOps.",
    },
];

export default function Achievements() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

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

            // Animate cards with stagger
            const cards = document.querySelectorAll('.achievement-card');
            cards.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 50, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.6,
                        delay: index * 0.1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: cardsRef.current,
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
            id="achievements"
            className="relative min-h-screen py-24 px-4 md:px-8 lg:px-16 -mt-20"
            style={{ willChange: 'transform' }}
        >
            {/* Background - Consistent opacity for seamless transitions */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/85" />
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-cyan-900/15 to-cyan-900/10" />
            </div>

            {/* Section Header */}
            <div className="relative z-10 max-w-5xl mx-auto mb-16 text-center">
                <BlurText
                    text="Achievements & Impact"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="text-4xl md:text-6xl font-bold text-white mb-4 justify-center"
                />
                <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-6">
                    Showcasing milestones of innovation, collaboration, and real-world impact through technology and leadership.
                </p>
                {/* Underline accent */}
                <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-cyan-500 mx-auto rounded-full" />
            </div>

            {/* Achievement Cards Grid */}
            <div ref={cardsRef} className="relative z-10 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {achievements.map((achievement, index) => (
                        <AchievementCard key={index} achievement={achievement} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function AchievementCard({ achievement }: { achievement: AchievementData }) {
    return (
        <motion.div
            className="achievement-card group"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="h-full p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center">
                        {achievement.icon ? (
                            <img
                                src={achievement.icon}
                                alt={achievement.title}
                                className="w-8 h-8 object-contain"
                                style={{ filter: achievement.iconInvert ? "invert(1)" : "none" }}
                            />
                        ) : achievement.isAward ? (
                            <span className="text-2xl">{achievement.awardIcon}</span>
                        ) : achievement.isCommunity ? (
                            <span className="text-2xl text-cyan-400">{achievement.communityIcon}</span>
                        ) : null}
                    </div>
                </div>

                {/* Date */}
                <div className="text-center mb-3">
                    <p className="text-white font-bold text-xl">{achievement.date}</p>
                    {achievement.dateEnd && (
                        <p className="text-gray-500 text-sm">– {achievement.dateEnd}</p>
                    )}
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold text-center mb-3 text-base">
                    {achievement.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm text-center leading-relaxed">
                    {achievement.description}
                </p>
            </div>
        </motion.div>
    );
}
