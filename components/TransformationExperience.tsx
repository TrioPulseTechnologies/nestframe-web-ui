"use client";

import Image from "next/image";
import {
    motion,
    useScroll,
    useTransform,
    useMotionTemplate,
} from "framer-motion";
import { useRef } from "react";

export default function TransformationExperience() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const revealWidth: any = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 100]
    );

    const clipPath = useMotionTemplate`
  inset(0% ${100 - revealWidth}% 0% 0%)
`;

    const titleOpacity = useTransform(
        scrollYProgress,
        [0, 0.2],
        [1, 0]
    );

    const statsOpacity = useTransform(
        scrollYProgress,
        [0.6, 0.9],
        [0, 1]
    );

    return (
        <section
            ref={sectionRef}
            className="relative h-[300vh] bg-[#f7f2eb]"
        >
            <div className="sticky top-0 h-screen overflow-hidden">

                {/* EMPTY ROOM */}
                <div className="absolute inset-0">
                    <Image
                        src="/images/empty-room.png"
                        alt="Empty Interior"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* LUXURY ROOM */}
                <motion.div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath }}
                >
                    <Image
                        src="/images/luxury-room.png"
                        alt="Luxury Interior"
                        fill
                        className="object-cover"
                    />
                </motion.div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20" />

                {/* Center Content */}
                <motion.div
                    style={{ opacity: titleOpacity }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <div className="text-center text-white">
                        <p className="text-sm uppercase tracking-[0.4em]">
                            Experience The Transformation
                        </p>

                        <h2 className="mt-6 text-5xl font-light md:text-7xl">
                            From Empty Space
                            <br />
                            To Refined Living
                        </h2>

                        <p className="mx-auto mt-8 max-w-xl text-white/80">
                            Scroll to discover how thoughtful design transforms
                            architecture into a luxury living experience.
                        </p>
                    </div>
                </motion.div>

                {/* BEFORE / AFTER LABELS */}
                <div className="absolute left-10 top-10 z-20">
                    <div className="rounded-full bg-white/10 px-5 py-3 backdrop-blur-md">
                        <p className="text-xs tracking-[0.25em] text-white">
                            BEFORE
                        </p>
                    </div>
                </div>

                <div className="absolute right-10 top-10 z-20">
                    <div className="rounded-full bg-white/10 px-5 py-3 backdrop-blur-md">
                        <p className="text-xs tracking-[0.25em] text-white">
                            AFTER
                        </p>
                    </div>
                </div>

                {/* STATS */}
                <motion.div
                    style={{ opacity: statsOpacity }}
                    className="absolute bottom-12 left-1/2 z-20 w-full max-w-5xl -translate-x-1/2 px-6"
                >
                    <div className="grid gap-4 rounded-[32px] bg-white/10 p-8 backdrop-blur-xl md:grid-cols-4">
                        <div>
                            <p className="text-4xl font-light text-white">95m²</p>
                            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/70">
                                Interior Area
                            </p>
                        </div>

                        <div>
                            <p className="text-4xl font-light text-white">24</p>
                            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/70">
                                Custom Elements
                            </p>
                        </div>

                        <div>
                            <p className="text-4xl font-light text-white">7</p>
                            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/70">
                                Lighting Layers
                            </p>
                        </div>

                        <div>
                            <p className="text-4xl font-light text-white">12</p>
                            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/70">
                                Material Finishes
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* SCROLL INDICATOR */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                    <motion.div
                        animate={{
                            y: [0, 10, 0],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 2,
                        }}
                        className="text-sm tracking-[0.3em] text-white/70"
                    >
                        SCROLL
                    </motion.div>
                </div>
            </div>
        </section>
    );
}