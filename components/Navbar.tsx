"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ConsultationModal from "./ConsulationModal";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">

      <div
        className="
    border-b
    border-[#d6c6b6]
    bg-[#e9dfd2]/90
    backdrop-blur-md
    shadow-[0_4px_24px_rgba(0,0,0,0.08)]
  "
      >
        <div
          className="
                        mx-auto
                        flex
                        h-20
                        max-w-7xl
                        items-center
                        justify-between
                        px-5
                        lg:px-8
                    "
        >

          {/* Logo */}

          <Link
            href="/"
            className="flex items-center"
          >
            <Image
              src="/nestFrameLogo.svg"
              alt="Nestframe"
              width={90}
              height={30}
              priority
              className="
                                h-auto
                                w-[65px]
                                md:w-[75px]
                                lg:w-[90px]
                            "
            />
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-10 md:flex">

            <Link
              href="/"
              className="
                                text-sm
                                font-medium
                                tracking-wide
                                text-[#4b3b2d]
                                transition
                                hover:text-[#8b7355]
                            "
            >
              Home
            </Link>

            <Link
              href="/projects"
              className="
                                text-sm
                                font-medium
                                tracking-wide
                                text-[#4b3b2d]
                                transition
                                hover:text-[#8b7355]
                            "
            >
              Projects
            </Link>

            <Link
              href="/about-us"
              className="
                                text-sm
                                font-medium
                                tracking-wide
                                text-[#4b3b2d]
                                transition
                                hover:text-[#8b7355]
                            "
            >
              About
            </Link>

            <Link
              href="/contact"
              className="
                                text-sm
                                font-medium
                                tracking-wide
                                text-[#4b3b2d]
                                transition
                                hover:text-[#8b7355]
                            "
            >
              Contact
            </Link>

          </nav>

          {/* Desktop CTA */}

          <button
            onClick={() => setIsModalOpen(true)}
            className="
    hidden
    rounded-full
    bg-[#6b4f3a]
    hover:bg-[#563f2d]
    px-6
    py-3
    text-sm
    font-medium
    text-white
    transition-all
    duration-300
    hover:scale-105
    md:block
  "
          >
            Book Consultation
          </button>

          {/* Mobile Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#4b3b2d] md:hidden"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile Menu */}

        <div
          className={`
                        overflow-hidden
                        transition-all
                        duration-300
                        md:hidden
                        ${isOpen
              ? "max-h-[400px] opacity-100"
              : "max-h-0 opacity-0"
            }
                    `}
        >
          <nav
            className="
                            flex
                            flex-col
                            gap-6
                            border-t
                            border-[#e6ddd2]
                            bg-[#e9dfd2]
                            px-6
                            py-6
                        "
          >

            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-[#4b3b2d]"
            >
              Home
            </Link>

            <Link
              href="/projects"
              onClick={() => setIsOpen(false)}
              className="text-[#4b3b2d]"
            >
              Projects
            </Link>

            <Link
              href="/about-us"
              onClick={() => setIsOpen(false)}
              className="text-[#4b3b2d]"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="text-[#4b3b2d]"
            >
              Contact
            </Link>

            <button
              onClick={() => {
                setIsModalOpen(true);
                setIsOpen(false);
              }}
              className="
    mt-2
    rounded-full
    bg-[#5b4636]
    px-5
    py-3
    text-white
  "
            >
              Book Consultation
            </button>

          </nav>
        </div>

      </div>
      <ConsultationModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </header>
  );
}