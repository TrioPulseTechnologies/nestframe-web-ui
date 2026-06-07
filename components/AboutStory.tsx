"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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

const slideLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const slideRight = {
  hidden: {
    opacity: 0,
    x: 60,
    scale: 1.08,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
};

export default function AboutStory() {
  return (
    <section className="bg-[#e9dfd2] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              whileHover={{
                y: -4,
              }}
              transition={{
                duration: 0.4,
              }}
              className="rounded-[2rem] bg-[#f7f2eb] p-10 shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            >
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="text-sm uppercase tracking-[0.35em] text-[#8b7561]"
              >
                Studio story
              </motion.p>
              <motion.h3
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mt-6 text-3xl font-semibold tracking-tight"
              >
                Creating spaces that feel curiously calm.
              </motion.h3>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="mt-6 text-base leading-7 text-[#5b4f44]"
              >
                Nestframe Studio was founded to rethink how modern interiors are made.
                We work across residential and boutique hospitality projects, bringing
                a restrained palette, custom detailing, and a focus on atmosphere to every
                commission.
              </motion.p>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-6 text-base leading-7 text-[#5b4f44]"
              >
                Our practice is shaped by the belief that good design is sustainable, enduring,
                and intimately connected to the people who inhabit it.
              </motion.p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -4,
            }}
            className="relative overflow-hidden rounded-[2rem] bg-[#1b1713] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
          >
            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
              }}
            >
              <Image
                src="/images/luxury-room.png"
                alt="Elegant interior detail"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.7,
                duration: 0.8,
              }}
              className="absolute bottom-0 left-0 right-0 p-8 text-white"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-white/70">
                Signature work
              </p>
              <p className="mt-4 max-w-xl text-lg leading-8 text-white/85">
                A calm, layered interior built around rich surfaces and generous natural light.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section >
  );
}
