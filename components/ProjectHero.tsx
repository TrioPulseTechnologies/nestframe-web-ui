"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type ProjectHeroProps = {
  project: {
    title: string;
    category: string;
    short: string;
    cover: string;
    location?: string;
    area?: string;
    budget?: string;
    completion?: string;
  };
};

export default function ProjectHero({
  project,
}: ProjectHeroProps) {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background */}
      <Image
        src={project.cover}
        alt={project.title}
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="mx-auto max-w-6xl px-6 text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm uppercase tracking-[0.45em] text-white/70"
          >
            {project.category}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 text-6xl font-extralight leading-none md:text-8xl"
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.5,
              duration: 1,
            }}
            className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/80"
          >
            {project.short}
          </motion.p>

          {/* Project Facts */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.8,
              duration: 0.8,
            }}
            className="
              mx-auto
              mt-14
              grid
              max-w-4xl
              grid-cols-2
              gap-6
              rounded-[30px]
              border
              border-white/15
              bg-white/10
              p-6
              backdrop-blur-xl
              md:grid-cols-4
            "
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Location
              </p>
              <p className="mt-2 text-lg">
                {project.location || "Ahmedabad"}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Area
              </p>
              <p className="mt-2 text-lg">
                {project.area || "2,400 sq ft"}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Budget
              </p>
              <p className="mt-2 text-lg">
                {project.budget || "₹48 Lakhs"}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Completion
              </p>
              <p className="mt-2 text-lg">
                {project.completion || "2025"}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 text-white/70"
      >
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.3em]">
            Scroll
          </span>

          <span className="mt-3 text-xl">↓</span>
        </div>
      </motion.div>
    </section>
  );
}