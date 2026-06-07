"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const slideLeft = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const slideRight = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const steps = [
  {
    title: "Discovery",
    content:
      "We listen deeply to understand how you live, what matters to you, and the mood you want to create. This becomes the foundation for every decision.",
  },
  {
    title: "Concept",
    content:
      "We develop a clear design direction grounded in spatial flow, material harmony, and your personal style. Every element serves the whole.",
  },
  {
    title: "Materiality",
    content:
      "We curate natural stones, warm woods, soft textiles, and refined finishes that work together at every scale, creating depth and warmth.",
  },
  {
    title: "Execution",
    content:
      "We manage every detail with precision, working closely with craftspeople and architects to ensure the final result matches the vision.",
  },
  {
    title: "Light & Atmosphere",
    content:
      "We design lighting and spatial proportions to create mood and ambiance. The space should feel both beautiful and naturally livable.",
  },
  {
    title: "Living",
    content:
      "Your finished interior feels effortless to inhabit. Elegant without being precious. A space designed to grow more beautiful with time and use.",
  },
];

export default function AboutProcess() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mb-16 text-center"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
          Our approach
        </p>

        <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          How we shape your interior
        </h2>
      </motion.div>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
      >
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            variants={index % 2 === 0 ? slideLeft : slideRight}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -8,
            }}
            className="
              rounded-[1.5rem]
              bg-[#fff5e7]
              p-8
              shadow-[0_12px_30px_rgba(0,0,0,0.04)]
              transition-shadow
              duration-500
              hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)]
            "
          >
            <motion.div variants={fadeUp}>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8b7561]">
                {step.title}
              </p>

              <p className="mt-4 text-base leading-7 text-[#5b4f44]">
                {step.content}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}