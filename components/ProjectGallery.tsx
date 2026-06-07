"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
    images: string[];
}

export default function ProjectGallery({ images }: Props) {
    return (
        <section className="bg-[#faf8f5] py-10">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-6 md:grid-cols-12">

                    <motion.div
                        className="relative col-span-12 h-[650px] overflow-hidden rounded-[32px] md:col-span-8"
                        initial={{ opacity: 0, scale: 1.05 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <Image
                            src={images[0]}
                            alt=""
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    <motion.div
                        className="relative col-span-12 h-[650px] overflow-hidden rounded-[32px] md:col-span-4"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <Image
                            src={images[1]}
                            alt=""
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    <motion.div
                        className="relative col-span-12 h-[420px] overflow-hidden rounded-[32px] md:col-span-5"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                    >
                        <Image
                            src={images[2]}
                            alt=""
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    <motion.div
                        className="relative col-span-12 h-[420px] overflow-hidden rounded-[32px] md:col-span-7"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                    >
                        <Image
                            src={images[3]}
                            alt=""
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}