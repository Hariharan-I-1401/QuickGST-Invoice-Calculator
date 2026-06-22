"use client";

import { motion } from "framer-motion";
import React from "react";

function FloatingPaths({ position, delay = 0 }: { position: number, delay?: number }) {
    const paths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        color: `rgba(15,23,42,${0.1 + i * 0.03})`,
        width: 0.5 + i * 0.03,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg
                className="w-full h-full text-slate-950 dark:text-white opacity-40 dark:opacity-20"
                viewBox="0 0 696 316"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
            >
                <title>Background Paths</title>
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={0.1 + path.id * 0.03}
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.3, 0.6, 0.3],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 20 + (path.id % 10) + 1,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                            delay: delay,
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

export function BackgroundPaths({
    children,
    reverse = false,
    delay = 0,
}: {
    children?: React.ReactNode;
    reverse?: boolean;
    delay?: number;
}) {
    return (
        <div className="relative w-full flex items-center justify-center overflow-hidden bg-transparent">
            {/* Using scale-y-[-1] creates a vertical mirror so the bottom connects to where the top ends! */}
            <div className={`absolute inset-0 ${reverse ? 'scale-y-[-1] opacity-60' : ''}`}>
                <FloatingPaths position={1} delay={delay} />
                <FloatingPaths position={-1} delay={delay} />
            </div>

            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
}
