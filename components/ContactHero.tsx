"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f2eb]">
      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[350px] w-[350px] rounded-full bg-[#eadfce]" />
        <div className="absolute right-[-100px] bottom-[-100px] h-[300px] w-[300px] rounded-full bg-[#e6d7c5]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.4em] text-[#8b7561]">
              Contact Nestframe
            </p>

            <h1 className="mt-8 text-5xl font-extralight leading-[0.95] text-[#231d18] md:text-7xl">
              Let's Create
              <br />
              Something
              <br />
              Beautiful.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#6b5f55]">
              Whether you're planning a complete home transformation,
              luxury apartment interior, villa renovation, or boutique
              commercial space, we'd love to hear about your vision.
            </p>

            {/* Stats */}
            <div className="mt-4 flex gap-12 border-t border-[#e5dbcf] pt-8">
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

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[40px] bg-[#e9dfd2] p-10 shadow-[0_30px_80px_rgba(0,0,0,0.08)]">

              <div className="space-y-8">

                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#8b7561]">
                    Consultation
                  </p>

                  <h3 className="mt-3 text-3xl font-light text-[#231d18]">
                    Tell us about
                    <br />
                    your space.
                  </h3>
                </div>

                <div className="h-px bg-[#d9cbbc]" />

                <div className="space-y-5">
                  <div>
                    <p className="text-sm text-[#8b7561]">
                      Residential Interiors
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#8b7561]">
                      Luxury Apartments
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#8b7561]">
                      Villas & Bungalows
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#8b7561]">
                      Hospitality Design
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.6,
                duration: 0.8,
              }}
              className="
                absolute
                -bottom-8
                -left-8
                rounded-[28px]
                bg-white
                px-8
                py-6
                shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              "
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#8b7561]">
                Response Time
              </p>

              <p className="mt-3 text-3xl font-light text-[#231d18]">
                24h
              </p>

              <p className="mt-2 text-sm text-[#6b5f55]">
                Initial consultation reply
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}