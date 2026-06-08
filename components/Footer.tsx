"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaPinterestP,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  return (
    <footer className="border-t border-[#d8cabd] bg-[#f8f4ef]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">

          {/* Brand */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="/nestFrameLogo.svg"
              alt="Nestframe"
              width={180}
              height={60}
              className="w-[150px]"
            />

            <p className="mt-8 max-w-md text-[15px] leading-8 text-[#5b4f44]">
              Nestframe Studio creates timeless interiors that blend
              luxury, comfort, and thoughtful craftsmanship. Every
              space is designed to feel calm, personal, and enduring.
            </p>

            <div className="mt-8 flex items-center gap-4">

              <a
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-[#d8cabd]
                  text-[#5b4f44]
                  transition-all duration-300
                  hover:bg-[#6b4f3a]
                  hover:text-white
                  hover:-translate-y-1
                "
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-[#d8cabd]
                  text-[#5b4f44]
                  transition-all duration-300
                  hover:bg-[#6b4f3a]
                  hover:text-white
                  hover:-translate-y-1
                "
              >
                <FaPinterestP size={18} />
              </a>

              <a
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-[#d8cabd]
                  text-[#5b4f44]
                  transition-all duration-300
                  hover:bg-[#6b4f3a]
                  hover:text-white
                  hover:-translate-y-1
                "
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-[#d8cabd]
                  text-[#5b4f44]
                  transition-all duration-300
                  hover:bg-[#6b4f3a]
                  hover:text-white
                  hover:-translate-y-1
                "
              >
                <FaLinkedinIn size={16} />
              </a>

            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <h3 className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Explore
            </h3>

            <ul className="mt-8 space-y-5">

              <li>
                <Link
                  href="/"
                  className="text-[#5b4f44] transition hover:text-[#8b7561]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/projects"
                  className="text-[#5b4f44] transition hover:text-[#8b7561]"
                >
                  Projects
                </Link>
              </li>

              <li>
                <Link
                  href="/about-us"
                  className="text-[#5b4f44] transition hover:text-[#8b7561]"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-[#5b4f44] transition hover:text-[#8b7561]"
                >
                  Contact
                </Link>
              </li>

            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <h3 className="text-sm uppercase tracking-[0.35em] text-[#8b7561]">
              Contact
            </h3>

            <div className="mt-8 space-y-6 text-[#5b4f44]">

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Email
                </p>
                <p className="mt-2">
                  hello@nestframe.studio
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Phone
                </p>
                <p className="mt-2">
                  +91 84698 76543
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#8b7561]">
                  Studio
                </p>
                <p className="mt-2 leading-7">
                  503 Elegance Avenue
                  <br />
                  Marine road,
                  <br />
                  Mumbai 400020
                </p>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Bottom Bar */}

        <div className="mt-16 border-t border-[#d8cabd] pt-8">

          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

            <p className="text-sm text-[#6d6156]">
              © 2026 Nestframe Studio. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-[#6d6156]">

              <Link
                href="#"
                className="transition hover:text-[#8b7561]"
              >
                Privacy Policy
              </Link>

              <Link
                href="#"
                className="transition hover:text-[#8b7561]"
              >
                Terms
              </Link>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}