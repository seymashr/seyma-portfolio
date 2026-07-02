"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center">

      <nav
        className={`
          mt-4 flex w-full max-w-7xl items-center justify-between px-8
          rounded-full border border-white/10
          bg-black/30 backdrop-blur-xl
          shadow-lg shadow-black/20
          transition-all duration-300
          ${scrolled ? "py-3" : "py-5"}
        `}
      >

        {/* LOGO */}
        <Link
          href="/"
          className="text-white font-bold tracking-widest text-sm hover:opacity-80 transition"
        >
          ŞEYMA.
        </Link>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-10 text-sm text-zinc-300">

          <Link
            href="#projects"
            className="relative group hover:text-white transition"
          >
            Projects
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all group-hover:w-full"></span>
          </Link>

          <Link
            href="#about"
            className="relative group hover:text-white transition"
          >
            About
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all group-hover:w-full"></span>
          </Link>

          <Link
            href="#contact"
            className="relative group hover:text-white transition"
          >
            Contact
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all group-hover:w-full"></span>
          </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          <a
  href="/cv/seymasihir.cv.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:text-white hover:border-white/30 transition"
>
  Download CV
</a>

          <div className="h-9 w-9 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold">
            ☼
          </div>

        </div>

      </nav>

    </header>
  );
}