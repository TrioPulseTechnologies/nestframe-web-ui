"use client";

import { motion } from "framer-motion";

export default function ClientQuote() {
  return (
    <section className="bg-[#faf8f5] py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-[40px] bg-white p-10 shadow-[0_25px_80px_rgba(0,0,0,0.05)] lg:p-16"
        >
          {/* Background Accent */}
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#f6efe7] blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Client Experience
            </p>

            <div className="mt-10 max-w-4xl">
              <span className="text-7xl leading-none text-[#d9c8b7]">
                “
              </span>

              <h3 className="mt-2 text-3xl font-light leading-relaxed text-[#231d18] md:text-5xl">
                The transformation exceeded every expectation.
                What started as an empty apartment became a warm,
                refined home that feels timeless and deeply personal.
              </h3>
            </div>

            <div className="mt-12 flex flex-col gap-8 border-t border-[#ece3d8] pt-10 md:flex-row md:items-center md:justify-between">
              {/* Client */}
              <div>
                <p className="text-xl font-medium text-[#231d18]">
                  Sarah Mitchell
                </p>

                <p className="mt-2 text-sm tracking-[0.15em] uppercase text-[#8b7561]">
                  Private Residence Client
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-10">
                <div>
                  <p className="text-3xl font-light text-[#231d18]">
                    5★
                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8b7561]">
                    Rating
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-light text-[#231d18]">
                    12
                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8b7561]">
                    Weeks
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-light text-[#231d18]">
                    95m²
                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8b7561]">
                    Interior
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}