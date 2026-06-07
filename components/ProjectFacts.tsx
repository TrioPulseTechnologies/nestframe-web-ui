"use client";

import { motion } from "framer-motion";

interface ProjectFactsProps {
  area: string;
  budget: string;
  duration: string;
  location: string;
  completed: string;
}

export default function ProjectFacts({
  area,
  budget,
  duration,
  location,
  completed,
}: ProjectFactsProps) {
  const facts = [
    { label: "Area", value: area },
    { label: "Budget", value: budget },
    { label: "Duration", value: duration },
    { label: "Location", value: location },
    { label: "Completed", value: completed },
  ];

  return (
    <section className="border-y border-[#e8ddd1] bg-[#faf8f5] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-5">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#9d866f]">
                {fact.label}
              </p>

              <p className="mt-4 text-xl font-light text-[#231d18]">
                {fact.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}