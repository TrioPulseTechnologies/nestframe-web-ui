"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function RoomTransformation() {
    return (
        <div className="relative h-screen w-full overflow-hidden">

            <Image
                src="/images/empty-room-updated.png"
                alt="Empty Room"
                fill
                priority
                className="object-cover"
            />

            <div className="absolute inset-0 bg-black/10" />

            <motion.div
                animate={{
                    width: ["0%", "100%", "100%", "0%"],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    times: [0, 0.4, 0.6, 1],
                    ease: "easeInOut",
                }}
                className="absolute inset-y-0 left-0 h-full overflow-hidden"
            >
                <div className="relative h-full w-screen">
                    <Image
                        src="/images/luxury-room-updated.png"
                        alt="Luxury Room"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>
            </motion.div>

            <motion.div
                animate={{
                    left: ["0%", "100%", "100%", "0%"],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    times: [0, 0.4, 0.6, 1],
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    top-0
                    h-full
                    w-[3px]
                    bg-white
                    shadow-[0_0_40px_rgba(255,255,255,0.9)]
                "
            />

            <motion.div
                animate={{
                    left: ["0%", "100%", "100%", "0%"],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    times: [0, 0.4, 0.6, 1],
                    ease: "easeInOut",
                }}
                className="
                    pointer-events-none
                    absolute
                    top-0
                    h-full
                    w-32
                    -translate-x-1/2
                "
            >
                <div className="h-full w-full bg-amber-200/30 blur-3xl" />
            </motion.div>
        </div>
    );
}