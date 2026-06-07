"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface NextProjectProps {
  project: {
    slug: string;
    title: string;
    short: string;
    cover: string;
    area: string;
    completed: string;
  };
}

export default function NextProject({ project }: NextProjectProps) {
  return (
    <section className="bg-[#faf8f5] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="group block overflow-hidden rounded-[40px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.06)]"
          >
            <div className="grid lg:grid-cols-2">
              {/* Image */}
              <div className="relative h-[420px] overflow-hidden">
                <Image
                  src={project.cover}
                  alt="Next Project"
                  fill
                  className="object-cover transition duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-12 lg:p-16">
                <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
                  Next Project
                </p>

                <h2 className="mt-6 text-4xl font-light text-[#231d18] md:text-5xl">
                  {project.title}
                </h2>

                <p className="mt-6 max-w-lg text-lg leading-8 text-[#5c4f44]">
                  {project.short}
                </p>

                <div className="mt-10 flex gap-10">
                  <div>
                      <p className="text-3xl font-light text-[#231d18]">
                        {project.area}
                    </p>
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#8b7561]">
                      Area
                    </p>
                  </div>

                  <div>
                      <p className="text-3xl font-light text-[#231d18]">
                        {project.completed}
                    </p>
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#8b7561]">
                      Completed
                    </p>
                  </div>
                </div>

                <div className="mt-12 inline-flex items-center gap-4">
                  <span className="text-sm uppercase tracking-[0.3em] text-[#231d18]">
                    Explore Project
                  </span>

                  <motion.div
                    animate={{
                      x: [0, 8, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                  >
                    →
                  </motion.div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}