"use client";

import { motion } from "framer-motion";

interface Props {
  materials: string[];
}

export default function MaterialPalette({
  materials,
}: Props) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[0.35em] text-[#9d866f]">
          Materials & Finishes
        </p>

        <h2 className="mt-6 text-5xl font-light text-[#231d18]">
          Carefully selected textures and finishes.
        </h2>

        <div className="mt-12 flex flex-wrap gap-4">
          {materials.map((material, index) => (
            <motion.div
              key={material}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
              }}
              className="rounded-full border border-[#e8ddd1] px-6 py-4"
            >
              {material}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}