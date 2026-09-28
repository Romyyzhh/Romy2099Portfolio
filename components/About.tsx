"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DecryptedText from "./DecryptedTextComponent";
import AboutDescription from "./AboutDescription";


if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".about-fade",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    force3D: true, // GPU acceleration
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="about" className="relative min-h-screen bg-black py-16 md:py-20 px-4 sm:px-6 lg:px-12 flex items-center overflow-hidden">


            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 items-center">
                    {/* Name + intro */}
                    <div className="max-w-4xl space-y-8 sm:space-y-10">
                        <div className="about-fade">
                            <h1
                                className="font-black uppercase leading-[0.95] tracking-tight text-[2.75rem] sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl 2xl:text-8xl"
                                style={{ wordBreak: 'keep-all' }}
                            >
                                <span className="block text-white">MUHAMMAD</span>
                                <span className="block text-white">ALVIN</span>
                                <span className="block text-white">KAROMY</span>
                            </h1>
                        </div>

                        <div className="about-fade border-t border-white/15 pt-8">
                            <h2 className="text-base break-words font-bold uppercase tracking-wide text-white/85 sm:text-lg md:text-xl lg:text-2xl">
                                <DecryptedText
                                    text="EXPERIENCED GRAPHIC & VISUAL DESIGNER - Frontend Developer"
                                    animateOn="view"
                                    revealDirection="center"
                                />
                            </h2>
                        </div>

                        <div className="about-fade flex flex-wrap items-center gap-x-8 gap-y-5">
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-medium text-green-400">Available for new projects</span>
                            </div>

                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-white/90"
                            >
                                CONTACT ME
                                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* About Description Section */}
                <AboutDescription />
            </div>
        </section>
    );
}
