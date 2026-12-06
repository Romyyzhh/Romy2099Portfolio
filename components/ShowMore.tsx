"use client";

import { Children, useState, type ReactNode } from "react";

export function ShowMoreButton({
    expanded,
    hiddenCount,
    onClick,
}: {
    expanded: boolean;
    hiddenCount: number;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={expanded}
            className="group inline-flex items-center gap-3 border border-white/20 px-6 py-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-white/70 transition-colors hover:border-white/60 hover:text-white"
        >
            <span>
                {expanded ? "Tampilkan lebih sedikit" : `Lebih banyak (${hiddenCount})`}
            </span>
            <svg
                className={`h-3 w-3 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 9l6 6 6-6"
                />
            </svg>
        </button>
    );
}

interface ShowMoreProps {
    children: ReactNode;
    /** How many items stay visible before "Lebih banyak" is pressed. */
    initial: number;
    /** Classes for the items wrapper (the grid). */
    className?: string;
}

/** Collapses a grid of items to `initial` entries and reveals the rest on click. */
export default function ShowMore({ children, initial, className }: ShowMoreProps) {
    const [expanded, setExpanded] = useState(false);
    const items = Children.toArray(children);
    const hiddenCount = items.length - initial;
    const visible = expanded ? items : items.slice(0, initial);

    return (
        <div>
            <div className={className}>{visible}</div>

            {hiddenCount > 0 && (
                <div className="mt-10 flex justify-center">
                    <ShowMoreButton
                        expanded={expanded}
                        hiddenCount={hiddenCount}
                        onClick={() => setExpanded((value) => !value)}
                    />
                </div>
            )}
        </div>
    );
}
