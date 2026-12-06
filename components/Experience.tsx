"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "./ScrollRevealComponent";
import BlurText from "./BlurTextComponent";
import CircularGallery from "./CircularGallery";
import BemFstGallery, { IKMATIF_ITEMS, KKN_ITEMS } from "./BemFstGallery";
import ShowMore, { ShowMoreButton } from "./ShowMore";


if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

/** Items shown before the "Lebih banyak" button is pressed. */
const OTHERS_INITIAL = 3;

const OTHER_CREATIONS = [
    { image: "/assets/aurora.jpg", text: "Shiny Green" },
    { image: "/assets/aurorapurple.jpg", text: "Aurora Murasaki" },
    { image: "/assets/aurora3.jpg", text: "Cliff Aurora" },
    { image: "/assets/redeye.jpg", text: "Night Eye" },
    { image: "/assets/redhorse.png", text: "Red Horse" },
];

function InstagramLink({ href, handle }: { href: string; handle: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/60 transition-colors hover:text-white"
        >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            {handle}
            <span className="transition-transform group-hover:translate-x-1">↗</span>
        </a>
    );
}

export default function Experience() {
    const containerRef = useRef<HTMLElement>(null);

    const experiments = [
        {
            id: "001",
            title: "Sidereal",
            subtitle: "Jacket Landing Page",
            image: "/assets/Sidereal.png",
            link: "https://siderealjacket.vercel.app/",
        },
        {
            id: "002",
            title: "Artoverse",
            subtitle: "Pinterest Web Like",
            image: "/assets/arto.png",
            link: "https://github.com/Romyyzhh/Artoverse-Pinterest-Web-Like-",
        },
        {
            id: "003",
            title: "Gym Majapahitz",
            subtitle: "Gym Website",
            image: "/assets/gymm.PNG",
            link: "https://github.com/Romyyzhh/GymMajapahitz",
        },
        {
            id: "004",
            title: "Furnishare",
            subtitle: "Marketplace",
            image: "/assets/uyguy.PNG",
            link: "https://github.com/Romyyzhh/MeubelUkirJepara",
        },
        {
            id: "005",
            title: "Village Map Territory Area",
            subtitle: "Saripan Village Map",
            image: "/assets/map.PNG",
            link: "https://github.com/Romyyzhh/SIG-Journey-Maps",
        },
    ];

    const [showAllCreations, setShowAllCreations] = useState(false);
    const visibleCreations = showAllCreations
        ? OTHER_CREATIONS
        : OTHER_CREATIONS.slice(0, OTHERS_INITIAL);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".experiment-card",
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.1,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-screen bg-black py-20 px-4 md:px-6 lg:px-12 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16">
                    <div className="flex-1">
                        <ScrollReveal
                            baseOpacity={0}
                            enableBlur={true}
                            baseRotation={5}
                            blurStrength={10}
                            textClassName="text-5xl md:text-7xl font-black uppercase text-white leading-tight mb-4"
                        >
                            WEB Development Projects
                        </ScrollReveal>
                    </div>

                    <div className="flex-1 max-w-xl">
                        <BlurText
                            text="These are my really beloved web projects, created to highlight my passion for frontend development and my commitment to high-quality, user-centered design. "
                            animateBy="words"
                            direction="top"
                            className="text-white/60 text-sm leading-relaxed mb-6 font-mono"
                        />

                    </div>
                </div>

                {/* Webflow Certification Badge */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest">

                        <span>SELECTED PORTFOLIO</span>
                    </div>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>

                {/* Experiments Grid - Stacked Layout */}
                <ShowMore
                    initial={2}
                    className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/20"
                >
                    {experiments.map((experiment) => (
                        <div
                            key={experiment.id}
                            className="experiment-card group relative bg-black border-r border-b border-white/20 p-8 flex flex-col gap-6"
                        >
                            {/* Top: Experiment ID */}
                            <div className="text-white/40 text-xs font-mono uppercase tracking-widest">
                                EXPERIMENT_{experiment.id}
                            </div>

                            {/* Middle: Image — clicking the thumbnail opens the live project */}
                            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-white/5 group-image">
                                <a
                                    href={experiment.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open ${experiment.title}`}
                                    className="absolute inset-0 block"
                                >
                                    <Image
                                        src={experiment.image}
                                        alt={experiment.title}
                                        fill
                                        loading="lazy"
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </a>

                                {/* View Clonable Button - Overlay */}
                                <div className="absolute bottom-4 left-4 z-10">
                                    <a
                                        href={experiment.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded transition-all duration-300"
                                    >
                                        <span>View Project</span>
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Bottom: Content */}
                            <div className="flex flex-col gap-2">
                                <h3 className="text-white font-black text-3xl md:text-4xl tracking-tight">
                                    {experiment.title}
                                </h3>

                                {experiment.subtitle && (
                                    <p className="text-white/60 text-sm font-mono">{experiment.subtitle}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </ShowMore>

                {/* Graphic Design Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 mt-32">
                    <div className="flex-1">
                        <ScrollReveal
                            baseOpacity={0}
                            enableBlur={true}
                            baseRotation={5}
                            blurStrength={10}
                            textClassName="text-5xl md:text-7xl font-black uppercase text-white leading-tight mb-4"
                        >
                            GRAPHIC & VISUAL DESIGN PROJECTS
                        </ScrollReveal>
                    </div>

                    <div className="flex-1 max-w-xl">
                        <BlurText
                            text="These are my most beloved graphic design projects exactly for Instagram Organizational Feed."
                            delay={50}
                            animateBy="words"
                            direction="top"
                            className="text-white/60 text-sm leading-relaxed mb-6 font-mono"
                        />
                    </div>
                </div>

                {/* BEM FST works — a plain lightbox grid, deliberately different
                    from the 3D strip below it */}
                <div className="mt-16 mb-8 flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-white/40 text-xs uppercase tracking-widest">
                        BEM FST — Organizational Works
                    </span>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>

                <BlurText
                    text="A collection of visual works created during my time at BEM FST — event posters, organizational campaigns, and documentation designs made to keep every activity looking consistent, bold, and on brand. Click any poster to view it full screen."
                    delay={40}
                    animateBy="words"
                    direction="top"
                    className="mb-4 max-w-2xl text-left text-sm leading-relaxed font-mono text-white/60"
                />

                <InstagramLink
                    href="https://www.instagram.com/bemfst.unisnu/"
                    handle="@bemfst.unisnu"
                />

                <BemFstGallery />

                {/* Ikmatif series — second lightbox grid */}
                <div className="mt-16 mb-8 flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-white/40 text-xs uppercase tracking-widest">
                        Ikmatif — Visual Series 11
                    </span>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>

                <BlurText
                    text="An Instagram feed created for the Informatics Engineering study program's anniversary event."
                    delay={40}
                    animateBy="words"
                    direction="top"
                    className="mb-4 max-w-2xl text-left text-sm leading-relaxed font-mono text-white/60"
                />

                <InstagramLink
                    href="https://www.instagram.com/infoikmatif.unisnu/"
                    handle="@infoikmatif.unisnu"
                />

                <BemFstGallery items={IKMATIF_ITEMS} />

                {/* KKN feed designs — third lightbox grid */}
                <div className="mt-16 mb-8 flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-white/40 text-xs uppercase tracking-widest">
                        KKN — Saujana Tunasari
                    </span>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>

                <BlurText
                    text="Instagram feed designs created for the KKN community program — announcement posts, documentation, and campaign visuals built to keep the feed consistent, readable, and engaging every single day."
                    delay={40}
                    animateBy="words"
                    direction="top"
                    className="mb-4 max-w-2xl text-left text-sm leading-relaxed font-mono text-white/60"
                />

                <InstagramLink
                    href="https://www.instagram.com/saujana.tunasari/"
                    handle="@saujana.tunasari"
                />

                <BemFstGallery items={KKN_ITEMS} />

                {/* Circular Gallery — the swipeable 3D strip, below the BEM grid */}
                <div className="mt-20">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                            Others Creation
                        </h3>
                        <span className="hidden font-mono text-xs uppercase tracking-widest text-white/40 sm:block">
                            Drag / Scroll →
                        </span>
                    </div>
                    <BlurText
                        text="A mix of side experiments — photo manipulations, color studies, and posters created outside of any client work. I used IbisPaint X to made this. (No AI Works) Drag or scroll to browse the strip."
                        delay={40}
                        animateBy="words"
                        direction="top"
                        className="mb-8 max-w-2xl text-left text-sm leading-relaxed font-mono text-white/60"
                    />
                    <div className="h-[50vh] w-full sm:h-[70vh]">
                        <CircularGallery
                            items={visibleCreations}
                            bend={0}
                            textColor="#ffffff"
                            borderRadius={0}
                            font="bold 24px sans-serif"
                            scrollSpeed={2}
                            scrollEase={0.08}
                        />
                    </div>

                    {OTHER_CREATIONS.length > OTHERS_INITIAL && (
                        <div className="mt-10 flex justify-center">
                            <ShowMoreButton
                                expanded={showAllCreations}
                                hiddenCount={OTHER_CREATIONS.length - OTHERS_INITIAL}
                                onClick={() => setShowAllCreations((value) => !value)}
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
