"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import ShowMore from "./ShowMore";

/** Posters shown before the "Lebih banyak" button is pressed. */
const GALLERY_INITIAL = 2;

interface BemItem {
    src: string;
    title: string;
    meta: string;
    /** Intrinsic size — reserves layout space before the PNG loads. */
    width: number;
    height: number;
}

/** Photos from the BEM FST (Kabinet Cakrawala) era — drop files in
 *  public/assets/BEM FST/ and adjust the titles here. */
export const BEM_ITEMS: BemItem[] = [
    { src: "/assets/BEM FST/1.png", title: "BEM FST — 01", meta: "Organizational Work", width: 1080, height: 1920 },
    { src: "/assets/BEM FST/2.png", title: "BEM FST — 02", meta: "Organizational Work", width: 1080, height: 1920 },
    { src: "/assets/BEM FST/3.png", title: "BEM FST — 03", meta: "Organizational Work", width: 911, height: 809 },
];

/** Ikmatif series — files live in public/assets/Ikmatif 11/. */
export const IKMATIF_ITEMS: BemItem[] = [
    { src: "/assets/Ikmatif 11/1.png", title: "IKMATIF — 01", meta: "Visual Series 11", width: 597, height: 794 },
    { src: "/assets/Ikmatif 11/2.png", title: "IKMATIF — 02", meta: "Visual Series 11", width: 594, height: 793 },
    { src: "/assets/Ikmatif 11/3.png", title: "IKMATIF — 03", meta: "Visual Series 11", width: 907, height: 407 },
];

/** KKN feed designs — files live in public/assets/KKN Feed Instagram/. */
export const KKN_ITEMS: BemItem[] = [
    { src: "/assets/KKN Feed Instagram/1.png", title: "KKN — 01", meta: "Saujana Tunasari", width: 670, height: 594 },
    { src: "/assets/KKN Feed Instagram/2.png", title: "KKN — 02", meta: "Saujana Tunasari", width: 395, height: 694 },
    { src: "/assets/KKN Feed Instagram/3.png", title: "KKN — 03", meta: "Saujana Tunasari", width: 391, height: 519 },
];

const pad = (n: number) => String(n).padStart(2, "0");

interface LightboxGridProps {
    items?: BemItem[];
}

export default function BemFstGallery({ items = BEM_ITEMS }: LightboxGridProps) {
    const [active, setActive] = useState<number | null>(null);

    const close = useCallback(() => setActive(null), []);
    const next = useCallback(
        () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
        [items.length]
    );
    const prev = useCallback(
        () =>
            setActive(
                (i) => (i === null ? i : (i - 1 + items.length) % items.length)
            ),
        [items.length]
    );

    // Keyboard nav + body scroll lock while the lightbox is open.
    useEffect(() => {
        if (active === null) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            else if (e.key === "ArrowRight") next();
            else if (e.key === "ArrowLeft") prev();
        };

        const previousOverflow = document.body.style.overflow;
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
        };
    }, [active, close, next, prev]);

    const current = active !== null ? items[active] ?? null : null;

    return (
        <div>
            {/* Grid — plain, quiet, poster-friendly (natural aspect, no crop) */}
            <ShowMore
                initial={GALLERY_INITIAL}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
                {items.map((item, i) => (
                    <button
                        key={item.src}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Open ${item.title}`}
                        className="group relative block overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] text-left"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={item.src}
                            alt={item.title}
                            width={item.width}
                            height={item.height}
                            loading="lazy"
                            className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />

                        {/* Hover veil + caption */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <div className="min-w-0">
                                <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/60">
                                    {item.meta}
                                </p>
                                <p className="truncate text-sm font-bold uppercase tracking-wide text-white">
                                    {item.title}
                                </p>
                            </div>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/40 text-sm text-white backdrop-blur-sm">
                                +
                            </span>
                        </div>
                    </button>
                ))}
            </ShowMore>

            {/* Lightbox */}
            {current && active !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.title}
                    className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
                >
                    {/* Click-away backdrop */}
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={close}
                        className="absolute inset-0 cursor-zoom-out"
                    />

                    {/* Top bar */}
                    <header className="relative z-10 flex items-center justify-between px-5 py-4 sm:px-8">
                        <span className="font-mono text-xs tracking-[0.3em] text-white/60">
                            {pad(active + 1)} / {pad(items.length)}
                        </span>
                        <button
                            type="button"
                            onClick={close}
                            aria-label="Close"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
                        >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </header>

                    {/* Image stage */}
                    <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 pb-2 sm:px-16">
                        <div className="relative h-full w-full max-w-5xl">
                            <Image
                                src={current.src}
                                alt={current.title}
                                fill
                                priority
                                className="object-contain"
                                sizes="100vw"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous"
                            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-white/60 sm:left-5"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Next"
                            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-white/60 sm:right-5"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    {/* Caption */}
                    <footer className="relative z-10 px-5 pb-6 text-center sm:px-8">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/50">
                            {current.meta}
                        </p>
                        <p className="mt-1 text-sm font-bold uppercase tracking-widest text-white">
                            {current.title}
                        </p>
                        <p className="mt-2 font-mono text-[0.6rem] tracking-[0.25em] text-white/35">
                            ← → to navigate · ESC to close
                        </p>
                    </footer>
                </div>
            )}
        </div>
    );
}
