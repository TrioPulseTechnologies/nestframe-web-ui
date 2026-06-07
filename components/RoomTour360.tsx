"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

interface Hotspot {
  id: number;
  title: string;
  description: string;
  x: string;
  y: string;
}

interface RoomTour360Props {
  image: string;
}

const hotspots: Hotspot[] = [
  {
    id: 1,
    title: "Custom Joinery",
    description:
      "Tailor-made oak cabinetry designed specifically for the space.",
    x: "28%",
    y: "45%",
  },
  {
    id: 2,
    title: "Feature Lighting",
    description:
      "Layered architectural lighting enhances depth and atmosphere.",
    x: "58%",
    y: "22%",
  },
  {
    id: 3,
    title: "Italian Stone",
    description:
      "Premium natural stone selected for texture and longevity.",
    x: "70%",
    y: "68%",
  },
  {
    id: 4,
    title: "Bespoke Seating",
    description:
      "Custom-designed furniture crafted for comfort and elegance.",
    x: "40%",
    y: "72%",
  },
];

export default function RoomTour360({
  image,
}: RoomTour360Props) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-[#9d866f]">
            Virtual Room Tour
          </p>

          <h2 className="mt-6 text-5xl font-light leading-tight text-[#231d18]">
            Explore the space through curated design details.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#5f544a]">
            Interact with key elements throughout the room to discover
            the materials, craftsmanship, and design decisions behind
            the project.
          </p>
        </div>

        <motion.div
          className="relative mt-16 overflow-hidden rounded-[40px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Image */}
          <div className="relative h-[700px] w-full">
            <Image
              src={image}
              alt="Virtual Room Tour"
              fill
              className="object-cover"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/10" />

          {/* Hotspots */}
          {hotspots.map((spot) => (
            <motion.button
              key={spot.id}
              className="absolute"
              style={{
                left: spot.x,
                top: spot.y,
              }}
              animate={{
                scale: [1, 1.25, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              onClick={() =>
                setActive(active === spot.id ? null : spot.id)
              }
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md">
                +
              </div>
            </motion.button>
          ))}

          {/* Active Info Card */}
          {active && (
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="absolute bottom-8 left-8 max-w-md rounded-[28px] bg-white/90 p-6 backdrop-blur-xl"
            >
              <h3 className="text-xl font-medium text-[#231d18]">
                {hotspots.find((s) => s.id === active)?.title}
              </h3>

              <p className="mt-3 leading-7 text-[#5f544a]">
                {hotspots.find((s) => s.id === active)?.description}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}