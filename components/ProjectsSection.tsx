"use client";

import Image from "next/image";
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

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectsSection() {
  return (
    <motion.section
      className="bg-[#f7f2eb] py-24 text-[#231d18]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      transition={{
        duration: 1.3,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={fadeUp} className="mx-auto max-w-3xl pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
            Featured Projects
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Interiors crafted for modern living, elevated with quiet luxury.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#5c4f44]">
            Discover a signature collection of studio projects where refined materials,
            layered textures, and bespoke details create calm, inviting spaces.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.article
            className="group overflow-hidden rounded-[2rem] bg-[#1b1713] shadow-[0_32px_80px_rgba(0,0,0,0.12)]"
            variants={slideLeft}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative h-[420px] w-full overflow-hidden">
              <Image
                src="/images/signatureResidence.png"
                alt="Signature residential interior"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            </div>
            <div className="p-8 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-100/80">
                Signature Residence
              </p>
              <h3 className="mt-4 text-3xl font-semibold">
                Modern family living with sculptural details and warm textures.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
                Designed for everyday elegance, this residence blends custom joinery,
                layered natural finishes, and generous storage to make every room feel
                intentional and effortless.
              </p>
              <div className="mt-8 grid gap-4 text-sm text-white/80">
                <div className="rounded-2xl bg-white/5 p-4 backdrop-blur-md">
                  <p className="font-semibold">Implementation</p>
                  <p className="mt-2 leading-6">
                    Collaborative planning, material selection, and tailored layout
                    planning ensured the home feels open yet intimate.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 backdrop-blur-md">
                  <p className="font-semibold">Design approach</p>
                  <p className="mt-2 leading-6">
                    Soft stone, warm wood, and tonal metals balance polished luxury
                    with comfortable, live-in warmth.
                  </p>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="group overflow-hidden rounded-[2rem] bg-[#fbf6ef] shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            variants={slideRight}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}

          >
            <div className="relative h-[420px] w-full overflow-hidden">
              <Image
                src="/images/boutiqueHospitality.png"
                alt="Boutique hospitality interior"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8b7561]">
                Boutique Hospitality Suite
              </p>
              <h3 className="mt-4 text-3xl font-semibold text-[#231d18]">
                A refined studio concept for high-end entertaining and travel.
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#5b4f44]">
                This major work highlights our ability to create intimate, layered spaces
                with mood-driven finishes, soft lighting, and curated custom furnishings.
              </p>
              <div className="mt-8 grid gap-4 text-sm text-[#5b4f44]">
                <div className="rounded-2xl bg-[#fff5e7] p-4">
                  <p className="font-semibold">Implementation</p>
                  <p className="mt-2 leading-6">
                    A focused build process, specialist sourcing, and detailed styling
                    ensured each area feels distinct yet unified.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#fff5e7] p-4">
                  <p className="font-semibold">Design approach</p>
                  <p className="mt-2 leading-6">
                    Deep neutrals, sculptural lighting, and textured surfaces create
                    a welcoming, elevated atmosphere.
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
