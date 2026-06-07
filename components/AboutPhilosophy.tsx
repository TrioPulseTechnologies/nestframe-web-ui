"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function AboutPhilosophy() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

        {/* LEFT */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
            Our philosophy
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Design that feels effortless in every room.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5c4f44]">
            We believe great interiors are grounded in daily living,
            not just in beautiful objects. Every project begins with
            how people move, rest, and gather, then grows from there
            with curated materials, layered lighting, and bespoke
            details that make each space feel complete.
          </p>
        </motion.div>

        {/* RIGHT CARD */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="
            space-y-6
            rounded-[2rem]
            bg-[#fff5e7]
            p-8
            shadow-[0_24px_60px_rgba(0,0,0,0.08)]
            transition-all
            duration-500
            hover:-translate-y-1
          "
        >
          <motion.div
            variants={fadeRight}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Made for living
            </p>

            <p className="mt-4 text-base leading-7 text-[#5b4f44]">
              Our interiors are elegant without being precious.
              We prioritize comfort, function, and a tactile sense
              of warmth so rooms can be used every day.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Materials first
            </p>

            <p className="mt-4 text-base leading-7 text-[#5b4f44]">
              Natural stone, warm wood, soft textiles, and quiet
              metal finishes are chosen to work together at every
              scale—from the floor to the smallest detail.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Collaborative process
            </p>

            <p className="mt-4 text-base leading-7 text-[#5b4f44]">
              We build relationships with clients, architects,
              and craftspeople to make sure the finished space
              is as thoughtful as the process that created it.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}