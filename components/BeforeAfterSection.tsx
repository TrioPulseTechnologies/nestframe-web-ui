"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSection({
  beforeImage,
  afterImage,
}: Props) {
  return (
    <section className="bg-[#faf8f5] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#9d866f]">
            Transformation
          </p>

          <h2 className="mt-6 text-5xl font-light text-[#231d18]">
            Before & After
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[550px] overflow-hidden rounded-[32px]">
              <Image
                src={beforeImage}
                alt="Before"
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#9d866f]">
              Before
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[550px] overflow-hidden rounded-[32px]">
              <Image
                src={afterImage}
                alt="After"
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#9d866f]">
              After
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}