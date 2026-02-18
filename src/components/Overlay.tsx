"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    // 1. Name (Top Center): Appear 0 - 0.1
    const yName = useTransform(scrollYProgress, [0, 0.1], [50, 0]);
    const opacityName = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

    // 2. Upper Left ("Breaking down..."): Appear 0.15 - 0.25
    const xUpperLeft = useTransform(scrollYProgress, [0.15, 0.25], [-50, 0]);
    const opacityUpperLeft = useTransform(scrollYProgress, [0.15, 0.25, 0.9, 1], [0, 1, 1, 0]);

    // 3. Upper Right ("Teaching..."): Appear 0.15 - 0.25
    const xUpperRight = useTransform(scrollYProgress, [0.15, 0.25], [50, 0]);
    const opacityUpperRight = useTransform(scrollYProgress, [0.15, 0.25, 0.9, 1], [0, 1, 1, 0]);

    // 4. Lower Left ("Working in fields..."): Appear 0.3 - 0.4
    const xLowerLeft = useTransform(scrollYProgress, [0.3, 0.4], [-50, 0]);
    const opacityLowerLeft = useTransform(scrollYProgress, [0.3, 0.4, 0.9, 1], [0, 1, 1, 0]);

    // 5. Lower Right ("200+ DSA..."): Appear 0.3 - 0.4
    const xLowerRight = useTransform(scrollYProgress, [0.3, 0.4], [50, 0]);
    const opacityLowerRight = useTransform(scrollYProgress, [0.3, 0.4, 0.9, 1], [0, 1, 1, 0]);

    return (
        <div ref={ref} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10 text-white font-sans">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* 1. Name (Top) */}
                <motion.div
                    style={{ y: yName, opacity: opacityName }}
                    className="absolute top-[10%] left-0 w-full text-center px-4"
                >
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tighter whitespace-nowrap">
                        Siddharth Krishna Gupta Kori
                    </h1>
                    <p className="mt-2 text-lg text-gray-300 font-light">
                        Budding AI/ML Engineer
                    </p>
                </motion.div>

                {/* LEFT SIDE */}
                <div className="absolute bottom-10 left-10 flex flex-col space-y-8 text-left max-w-xs">
                    {/* 2. Breaking Down (Upper) */}
                    <motion.div style={{ x: xUpperLeft, opacity: opacityUpperLeft }}>
                        <h2 className="text-lg md:text-xl font-bold leading-tight text-gray-200">
                            Breaking down complex <br /> tech through real experiments.
                        </h2>
                    </motion.div>

                    {/* 4. Working in ML (Lower) */}
                    <motion.div style={{ x: xLowerLeft, opacity: opacityLowerLeft }}>
                        <h2 className="text-lg md:text-xl font-bold leading-tight text-gray-200">
                            Working in fields of ML <br /> and RAG application development.
                        </h2>
                    </motion.div>
                </div>

                {/* RIGHT SIDE */}
                <div className="absolute bottom-10 right-10 flex flex-col space-y-8 text-right max-w-xs">
                    {/* 3. Teaching (Upper) */}
                    <motion.div style={{ x: xUpperRight, opacity: opacityUpperRight }}>
                        <h2 className="text-lg md:text-xl font-bold leading-tight text-gray-200">
                            Teaching what I build. <br /> Sharing what I learn.
                        </h2>
                    </motion.div>

                    {/* 5. DSA (Lower) */}
                    <motion.div style={{ x: xLowerRight, opacity: opacityLowerRight }}>
                        <h2 className="text-lg md:text-xl font-bold leading-tight text-gray-200">
                            200+ DSA problems <br /> on LeetCode.
                        </h2>
                    </motion.div>
                </div>

            </div>
        </div>
    );
}
