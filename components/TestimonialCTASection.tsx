"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const slideLeft = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const slideRight = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const ctaAnimation = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};


export default function TestimonialCTASection() {
  return (
    <motion.section
      className="bg-[#faf4ec] py-24 text-[#231d18]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      transition={{ duration: 1.1, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={fadeUp} className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
            Client Testimonials
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Trusted by clients who value refined interiors and thoughtful execution.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#5c4f44]">
            Discover how our studio’s major projects deliver calm, luxurious spaces
            with an emphasis on detail, comfort, and seamless living.
          </p>
        </motion.div>

        <motion.div className="mt-16 grid gap-8 xl:grid-cols-3" variants={container}>
          <motion.div
            className="rounded-[2rem] bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            variants={slideLeft}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -8,
            }}
          >
            <div className="flex items-center gap-2 text-[#8b7561]">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>★</span>
              ))}
            </div>
            <p className="mt-6 text-lg leading-8 text-[#231d18]">
              “They guided us through every choice with precision. The result is a home
              that feels polished, personal, and perfectly edited.”
            </p>
            <div className="mt-8 border-t border-[#e9dfd2] pt-6 text-sm text-[#5b4f44]">
              <p className="font-semibold">Mila Brooks</p>
              <p>Residential Client</p>
            </div>
          </motion.div>

          <motion.div
            className="rounded-[2rem] bg-[#1b1713] p-8 text-white shadow-[0_32px_80px_rgba(0,0,0,0.12)]"
            variants={fadeUp}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.3,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -8,
            }}
          >
            <div className="flex items-center gap-2 text-amber-200">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>★</span>
              ))}
            </div>
            <p className="mt-6 text-lg leading-8">
              “A complete transformation with timeless design and impeccable
              attention to detail. The studio made the whole process feel intuitive.”
            </p>
            <div className="mt-8 border-t border-white/15 pt-6 text-sm text-white/70">
              <p className="font-semibold">Elena Park</p>
              <p>Hospitality Developer</p>
            </div>
          </motion.div>

          <motion.div
            className="rounded-[2rem] bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            variants={slideRight}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -8,
            }}
          >
            <div className="flex items-center gap-2 text-[#8b7561]">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>★</span>
              ))}
            </div>
            <p className="mt-6 text-lg leading-8 text-[#231d18]">
              “They balanced beauty and function beautifully. Every room was designed
              to feel lived-in yet luxurious.”
            </p>
            <div className="mt-8 border-t border-[#e9dfd2] pt-6 text-sm text-[#5b4f44]">
              <p className="font-semibold">Chris Vale</p>
              <p>Luxury Homeowner</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 rounded-[2rem] bg-[#1b1713] p-10 text-white shadow-[0_32px_80px_rgba(0,0,0,0.12)] lg:mt-20"
          variants={ctaAnimation}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="text-sm uppercase tracking-[0.35em] text-amber-200/90">
            Studio Invitation
          </div>
          <h3 className="mt-6 text-3xl font-semibold">
            Bring clarity and calm to your next interior project.
          </h3>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75">
            We specialize in bringing premium residential and boutique hospitality
            visions to life with a thoughtful process, bespoke curation, and a sharp eye
            for elevated detail.
          </p>
          <button className="mt-10 inline-flex rounded-full bg-amber-200 px-8 py-4 text-sm font-semibold text-[#1b1713] transition hover:bg-[#f7e0af]">
            Schedule a Consultation
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
