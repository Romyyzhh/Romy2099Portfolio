"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

/**
 * VOGUE magazine-cover hero — three layers, bottom up:
 *   1. the empty barbershop scene (/assets/hero-bg.png)
 *   2. the editorial text layer (ROMY + portfolio lines)
 *   3. the cut-out figure (/assets/hero-person.png, transparent PNG)
 * so the ROMY masthead sits BEHIND the person while the supporting text
 * stays clear of him.
 *
 * Perpetual motion: the bottom marquee never stops and the star beside the
 * cover line spins slowly. On phones the copy is stepped down a size so it
 * never buries the figure.
 */
const MARQUEE_ITEMS = [
    "FRONTEND DEVELOPMENT",
    "CREATIVE DESIGN",
    "MOTION & INTERACTION",
    "CLEAN INTERFACES",
    "BOLD TYPOGRAPHY",
];

export default function Hero() {
    const rootRef = useRef<HTMLElement>(null);

    // Editorial entrance: masthead letters rise out of a clip mask, then the
    // meta rows and cover lines follow. fromTo so the StrictMode double-mount
    // always replays from the same start state.
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
            tl.fromTo(
                ".cover-masthead span",
                { yPercent: 118 },
                { yPercent: 0, duration: 1.2, stagger: 0.07, ease: "power4.out" },
                0.2
            )
                .fromTo(
                    ".cover-person",
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1.1 },
                    0.5
                )
                .fromTo(
                    ".cover-meta",
                    { y: 18, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.9, stagger: 0.15 },
                    0.9
                )
                .fromTo(
                    ".cover-line-left",
                    { y: 32, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1 },
                    1.05
                )
                .fromTo(
                    ".cover-line-right",
                    { y: 32, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1 },
                    1.2
                )
                .fromTo(
                    ".cover-quote",
                    { y: 26, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1 },
                    1.35
                )
                .fromTo(
                    ".cover-footer",
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.9 },
                    1.5
                )
                .fromTo(
                    ".cover-marquee",
                    { opacity: 0 },
                    { opacity: 1, duration: 1 },
                    1.6
                );
        }, rootRef);

        return () => ctx.revert();
    }, []);

    // One marquee strip = items joined twice, so translateX(-50%) loops seamlessly.
    const marqueeRun = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

    return (
        <section
            ref={rootRef}
            id="home"
            className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden bg-black"
        >
            {/* Layer 1 — the empty barbershop scene */}
            <div className="absolute inset-0">
                <Image
                    src="/assets/hero-bg.png"
                    alt=""
                    fill
                    priority
                    className="object-cover object-center"
                    /* object-cover on a portrait viewport zooms the 16:9 source
                        ~3×, so the rendered image is far wider than the viewport —
                        declare that or Next serves an undersized, blurry file. */
                    sizes="(max-width: 768px) 300vw, 100vw"
                    quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/35" />
            </div>

            {/* Layer 2 — the editorial text layer. Above the person on phones
                (the figure sits behind the copy there); below from sm up so
                the masthead tucks behind him as designed. */}
            <div className="absolute inset-0 z-20 text-white sm:z-10">
                {/* Top-left: masthead byline — Montserrat, high tracking */}
                <div className="cover-meta absolute left-5 top-16 sm:left-10 sm:top-24 md:left-14 md:top-28">
                    <div className="font-display text-[0.5rem] font-medium leading-[1.55] tracking-[0.32em] sm:text-xs sm:leading-[1.6] sm:tracking-[0.42em] md:text-sm">
                        <p>STYLE</p>
                        <p>PEOPLE</p>
                        <p>CULTURE</p>
                        <p>TODAY</p>
                    </div>
                </div>

                {/* Top-right: issue line — Montserrat */}
                <div className="cover-meta absolute right-5 top-16 text-right sm:right-10 sm:top-24 md:right-14 md:top-28">
                    <div className="font-display text-[0.5rem] font-medium leading-[1.55] tracking-[0.2em] sm:text-xs sm:leading-[1.6] sm:tracking-[0.28em] md:text-sm">
                        <p>PORTFOLIO</p>
                        <p>VOL. 01</p>
                        <p>DESIGNER EDITION</p>
                    </div>
                </div>

                {/* The ROMY masthead — Bodoni Moda. Lower on phones so it
                    clears the meta rows; the 12% the owner set from sm up. */}
                <div className="cover-masthead absolute inset-x-0 top-[17%] text-center sm:top-[12%]">
                    <h1
                        aria-label="ROMY"
                        className="masthead-shimmer overflow-hidden font-vogue text-[clamp(2.75rem,14vw,15rem)] font-bold uppercase leading-[0.82] tracking-[0.02em] drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-[clamp(4.5rem,16vw,15rem)]"
                    >
                        {"ROMY".split("").map((ch, i) => (
                            <span
                                key={i}
                                aria-hidden
                                className="inline-block will-change-transform"
                            >
                                {ch}
                            </span>
                        ))}
                    </h1>
                </div>

                {/* Left-middle: cover line — Bodoni Moda + slowly spinning star.
                    Stacked above the right-hand block on phones. */}
                <div className="cover-line-left absolute left-5 top-[30%] max-w-[40vw] sm:left-10 sm:top-[42%] sm:max-w-[46vw] md:left-14">
                    <h2 className="font-vogue text-[1.15rem] font-medium uppercase leading-[1.08] tracking-[0.03em] sm:text-[clamp(1.75rem,3vw,2.75rem)]">
                        DESIGN
                        <br />
                        IN
                        <br />
                        MOTION
                        <span
                            aria-hidden
                            className="animate-spin-slow ml-2 inline-block align-baseline text-[0.6em]"
                        >
                            ✦
                        </span>
                    </h2>
                    <p className="mt-3 font-display text-[0.5rem] font-medium uppercase tracking-[0.22em] text-white/85 sm:mt-4 sm:text-xs sm:tracking-[0.3em]">
                        CRAFTED BY ROMY
                        <br />
                        FRONTEND &amp; VISUAL
                    </p>
                </div>

                {/* Left-bottom: pull-quote — Cormorant Garamond italic */}
                <div className="cover-quote absolute bottom-[18%] left-5 sm:bottom-[16%] sm:left-10 md:left-14">
                    <p className="font-serif text-[1.3rem] font-medium italic leading-[0.95] sm:text-[clamp(1.75rem,3.4vw,3rem)]">
                        Crafted
                        <br />
                        with Intent
                    </p>
                    <p className="mt-2.5 font-display text-[0.5rem] font-medium uppercase tracking-[0.22em] text-white/85 sm:mt-3 sm:text-xs sm:tracking-[0.3em]">
                        BOLD
                        <br />
                        CLEAN
                        <br />
                        ALIVE
                    </p>
                </div>

                {/* Right-middle: cover line — Bodoni Moda italic. On phones it
                    sits below the left block so the two never meet. */}
                <div className="cover-line-right absolute right-5 top-[47%] max-w-[40vw] text-right sm:right-10 sm:top-[38%] sm:max-w-[42vw] md:right-14">
                    <h2 className="font-vogue text-[1.15rem] font-medium italic uppercase leading-[1.08] tracking-[0.03em] sm:text-[clamp(1.75rem,3vw,2.75rem)]">
                        STYLE
                        <br />
                        MEETS
                        <br />
                        CODE
                    </h2>
                    <p className="mt-3 font-display text-[0.5rem] font-medium uppercase tracking-[0.22em] text-white/85 sm:mt-4 sm:text-xs sm:tracking-[0.3em]">
                        INTERFACES
                        <br />
                        INTERACTIONS
                        <br />
                        IMPACT
                    </p>
                </div>

                {/* Bottom-right: footer line — Montserrat. Lifted clear of the
                    marquee on phones. */}
                <div className="cover-footer absolute bottom-[13%] right-5 text-right sm:bottom-[9%] sm:right-10 md:right-14">
                    <p className="font-display text-[0.5rem] font-medium uppercase tracking-[0.22em] text-white/85 sm:text-xs sm:tracking-[0.3em]">
                        SELECTED WORKS
                        <br />
                        SCROLL TO EXPLORE
                    </p>
                </div>

                {/* Bottom: the endless editorial marquee */}
                <div className="cover-marquee absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/10 bg-black/25 py-3 backdrop-blur-[2px]">
                    <div
                        aria-hidden
                        className="animate-hero-marquee flex w-max whitespace-nowrap will-change-transform"
                    >
                        {[0, 1].map((half) => (
                            <div key={half} className="flex">
                                {marqueeRun.map((item, i) => (
                                    <span
                                        key={`${half}-${i}`}
                                        className="font-display text-[0.6rem] font-medium uppercase tracking-[0.4em] text-white/75 sm:text-xs"
                                    >
                                        {item}
                                        <span className="mx-6 text-white/40">✦</span>
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Layer 3 — the cut-out figure, covering the masthead's lower half */}
            <div className="pointer-events-none absolute inset-0 z-10 sm:z-20">
                <Image
                    src="/assets/hero-person.png"
                    alt=""
                    fill
                    priority
                    className="cover-person object-cover object-center"
                    sizes="(max-width: 768px) 300vw, 100vw"
                    quality={90}
                />
            </div>
        </section>
    );
}
