"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/lib/projects";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const projectCard = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function ProjectsGallery() {
  return (
    <motion.section
      className="bg-[#faf8f5] py-28"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-[#9d866f]">
            Selected Projects
          </p>

          <h2 className="mt-6 text-4xl font-light tracking-tight text-[#231d18] sm:text-6xl">
            Interiors Crafted
            <br />
            With Purpose
          </h2>

          <p className="mt-8 text-lg leading-8 text-[#6b5f55]">
            Every project reflects a balance of elegance, functionality,
            and timeless design. Explore a curated selection of spaces
            transformed through thoughtful interior design.
          </p>
        </motion.div>

        {/* Projects */}
        <motion.div
          className="mt-24 grid gap-10 lg:grid-cols-2"
          variants={container}
        >
          {projects.map((project, index) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.slug}
            >
              <motion.article
                variants={projectCard}
                transition={{
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                key={project.title}
                className="group overflow-hidden rounded-[32px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]"
              >
                {/* Image */}
                <motion.div
                  className="relative h-[500px] overflow-hidden"
                  initial={{
                    scale: 1.12,
                  }}

                  whileInView={{
                    scale: 1,
                  }}

                  transition={{
                    duration: 1.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}

                  whileHover={{
                    y: -6,
                  }}
                >
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-1000 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                  {/* Project Number */}
                  <div className="absolute left-8 top-8">
                    <motion.span initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.4,
                        duration: 0.5,
                      }}>
                      {String(index + 1).padStart(2, "0")}
                    </motion.span>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-xs uppercase tracking-[0.35em] text-white/70">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-3xl font-light text-white">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                      {project.short}
                    </p>

                    <div className="mt-8 flex items-center justify-between">
                      <span className="text-sm uppercase tracking-[0.25em] text-white/80">
                        Explore Project
                      </span>

                      <span className="text-2xl text-white">↗</span>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.section >
  );
}