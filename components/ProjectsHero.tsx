"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectsHero() {
  return (
    <section className="bg-[#faf8f5] overflow-hidden">
      <div className="mx-auto max-w-7xl min-h-[calc(100vh-80px)] px-6 lg:px-8">

        <div className="grid min-h-[calc(100vh-90px)] items-center gap-10 lg:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <h1 className="mt-8 text-6xl font-extralight leading-[0.9] text-[#231d18] md:text-8xl">
              Spaces
              <br />
              Designed
              <br />
              To Last
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#6b5f55]">
              Explore a curated collection of homes, apartments,
              villas and lifestyle interiors designed with timeless
              materials, thoughtful planning and modern living in mind.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">
              <Link
                href="#projects"
                className="
                  rounded-full
                  bg-[#231d18]
                  px-8
                  py-4
                  text-white
                  transition
                  hover:scale-105
                "
              >
                View Projects
              </Link>

              <Link
                href="/contact"
                className="
                  rounded-full
                  border
                  border-[#d7c9bb]
                  bg-white
                  px-8
                  py-4
                  text-[#231d18]
                  transition
                  hover:bg-[#f3ede7]
                "
              >
                Start Your Project
              </Link>
            </div>

            <div className="mt-4 flex gap-12 border-t border-[#e6ddd2] pt-4">
              <div>
                <p className="text-4xl font-light text-[#231d18]">
                  50+
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Projects
                </p>
              </div>

              <div>
                <p className="text-4xl font-light text-[#231d18]">
                  8+
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Years
                </p>
              </div>

              <div>
                <p className="text-4xl font-light text-[#231d18]">
                  100%
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Bespoke
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-5">

              <motion.div
                initial={{ opacity: 0, y: -120 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden rounded-[32px]"
              >
                <div className="overflow-hidden rounded-[32px]">
                  <Image
                    src="/images/projects/projects_hero_1.png"
                    alt=""
                    width={700}
                    height={900}
                    className="h-[400px] w-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 120 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-10 overflow-hidden rounded-[32px]"
              >
                <div className="mt-10 overflow-hidden rounded-[32px]">
                  <Image
                    src="/images/projects/projects_hero_2_updated.png"
                    alt=""
                    width={700}
                    height={900}
                    className="h-[400px] w-full object-cover"
                  />
                </div>
              </motion.div>

            </div>

            <div
              className="
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                border
                border-white/70
                bg-white/80
                px-10
                py-8
                backdrop-blur-xl
                shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              "
            >
              <p className="text-center text-3xl font-light text-[#231d18]">
                50+
              </p>

              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                Completed Works
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}