"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f2eb] py-24 sm:py-32">
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-x-0 top-0 h-60 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_rgba(244,237,229,0.7))]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-sm uppercase tracking-[0.35em] text-[#8b7561]"
          >
            About Nestframe
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 text-5xl font-semibold tracking-tight text-[#231d18] sm:text-6xl"
          >
            Quiet luxury for everyday spaces.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.35,
            }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#5b4f44]"
          >
            Nestframe Studio designs interiors that feel warm, calm, and completely personal.
            We combine refined materials, thoughtful spatial flow, and quiet detail work to
            create homes and boutique hospitality environments that are both beautiful and
            naturally livable.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/projects"
              className="rounded-full bg-[#6b4f3a] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#5a4130]"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#8b7561] bg-white px-8 py-4 text-sm font-medium text-[#4b3b2d] transition hover:bg-[#fbf6ef]"
            >
              Book Consultation
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section >
  );
}
