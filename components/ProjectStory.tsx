"use client";

import { motion } from "framer-motion";

interface ProjectStoryProps {
  title: string;
  content: string;
}

export default function ProjectStory({
  title,
  content,
}: ProjectStoryProps) {
  return (
    <section className="bg-[#faf8f5] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-[#9d866f]">
              Design Story
            </p>

            <h2 className="mt-6 text-5xl font-light leading-tight text-[#231d18]">
              {title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg leading-9 text-[#5f544a]">
              {content}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}