"use client";

import RoomTransformation from "./RoomTransformation";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <RoomTransformation />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />
      <div className="absolute inset-0 z-20 flex items-center justify-center">

        <div className="max-w-5xl px-6 text-center text-white">

          <div className="mb-8 flex items-center justify-center gap-4">

            {/* <div className="h-px w-12 bg-white/60" />

            <p className="text-sm uppercase tracking-[0.5em] text-white/80">
              The Art Of Thoughtful Living
            </p>

            <div className="h-px w-12 bg-white/60" /> */}

          </div>

          <h1 className="leading-none">

            <span className="block text-6xl font-extralight md:text-8xl">
              Spaces Designed
            </span>

            <span className="mt-2 block text-6xl font-semibold md:text-8xl">
              For Modern Living
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75">
            Nestframe creates thoughtful interiors that balance
            beauty, comfort, and functionality—designed to reflect
            the way you live and the spaces you value most.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <button
              className="
                rounded-full
                bg-white
                px-8
                py-4
                font-medium
                text-black
                transition-all
                duration-300
                hover:scale-105
            "
            >
              Explore Projects
            </button>

            <button
              className="
                rounded-full
                border
                border-white/40
                bg-white/10
                px-8
                py-4
                font-medium
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-white/20
            "
            >
              Book Consultation
            </button>



          </div>

        </div>

      </div>

    </section>
  );
}
