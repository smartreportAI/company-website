"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ImageRevealProps {
    src: string;
    alt: string;
    className?: string;
    direction?: "horizontal" | "vertical" | "center";
}

export default function ImageReveal({
    src,
    alt,
    className = "",
    direction = "center"
}: ImageRevealProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"]
    });

    // Different reveal directions
    const clipPaths = {
        horizontal: useTransform(
            scrollYProgress,
            [0, 1],
            ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]
        ),
        vertical: useTransform(
            scrollYProgress,
            [0, 1],
            ["inset(50% 0% 50% 0%)", "inset(0% 0% 0% 0%)"]
        ),
        center: useTransform(
            scrollYProgress,
            [0, 1],
            ["inset(25% 25% 25% 25%)", "inset(0% 0% 0% 0%)"]
        ),
    };

    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 1]);
    const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

    return (
        <motion.div
            ref={ref}
            className={`overflow-hidden rounded-xl ${className}`}
            style={{
                clipPath: clipPaths[direction],
                opacity,
            }}
        >
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                style={{ scale }}
            />
        </motion.div>
    );
}
