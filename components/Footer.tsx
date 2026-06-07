"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  return (
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Nestframe Studio
            </p>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#5b4f44]">
              A premium interior design studio crafting modern, layered spaces for
              residential and boutique hospitality clients.
            </p>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Explore
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-[#5b4f44]">
              <li>
                <Link href="/projects" className="transition hover:text-[#8b7561]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="transition hover:text-[#8b7561]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#8b7561]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Contact
            </h3>
            <p className="mt-6 text-sm leading-7 text-[#5b4f44]">
              hello@nestframe.studio
            </p>
            <p className="mt-4 text-sm leading-7 text-[#5b4f44]">
              214 Waverly Lane, New York, NY
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-[#d6c6b6] pt-8 text-sm text-[#5b4f44]">
          © 2026 Nestframe Studio. Crafted for calm, considered interiors.
        </div>
      </div>
  );
}
