"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import LivePreview from "@/components/LivePreview";
import Reveal from "@/components/Reveal";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#09090B] text-white pt-28 relative">

      <Navbar />

      {/* HERO */}
      <Reveal>
        <section className="mx-auto flex min-h-screen max-w-7xl items-center px-8 relative z-10">

          {/* LEFT */}
          <div className="flex-1">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400"
            >
              Frontend Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl font-black leading-none md:text-8xl"
            >
              BUILDING
              <br />
              MODERN
              <br />
              WEB
              <br />
              EXPERIENCES.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 max-w-xl text-lg text-zinc-400"
            >
              I create fast, responsive and premium websites using modern technologies like Next.js, React and TypeScript.
            </motion.p>

            <motion.div
              className="mt-10 flex gap-4"
            >
              <button className="rounded-full bg-white px-8 py-4 text-black hover:scale-105 transition">
                View Projects
              </button>

              <button className="rounded-full border border-zinc-700 px-8 py-4 hover:border-white transition">
                Contact Me
              </button>
            </motion.div>

          </div>

          {/* RIGHT */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <LivePreview />
          </div>

        </section>
      </Reveal>

      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-8 py-32 relative z-10">

        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Selected Case Studies
        </h2>

        <p className="text-zinc-400 max-w-2xl mb-16">
          A selection of projects focused on performance, UX and modern UI systems.
        </p>

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          

          {/* PROJECT 1 */}
          <div className="group relative rounded-3xl border border-zinc-800 bg-zinc-950 p-6 overflow-hidden hover:border-white transition">

           <video
  src="/videos/wedding.mp4"
  className="h-64 w-full object-cover rounded-2xl"
  muted
  autoPlay
  loop
  playsInline
/>

            <div className="mt-6">

              <h3 className="text-2xl font-semibold">
                Wedding Invitation System
              </h3>
              <div className="flex flex-wrap gap-2 mt-5">
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Next.js
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    TypeScript
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Tailwind CSS
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Prisma
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    QR Code
  </span>
</div>

              <p className="text-zinc-400 mt-2">
                Digital RSVP system with QR-based guest tracking.
              </p>

              <button
                onClick={() => setSelectedProject(1)}
                className="mt-6 text-sm text-white underline underline-offset-4"
              >
                View Case Study →
              </button>

            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="group relative rounded-3xl border border-zinc-800 bg-zinc-950 p-6 overflow-hidden hover:border-white transition">

            
          <video
  src="/videos/travel.mp4"
  className="h-64 w-full object-cover rounded-2xl"
  muted
  autoPlay
  loop
  playsInline
/>  
            <div className="mt-6">

              <h3 className="text-2xl font-semibold">
                Türkiye Travel OS
              </h3>

              <p className="text-zinc-400 mt-2">
                AI-powered travel planning platform with maps and routing.
              </p>
<div className="flex flex-wrap gap-2 mt-5">
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Next.js
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    TypeScript
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Prisma
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    AI
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Google Maps
  </span>
</div>
              <button
                onClick={() => setSelectedProject(2)}
                className="mt-6 text-sm text-white underline underline-offset-4"
              >
                View Case Study →
              </button>
              
            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="group relative rounded-3xl border border-zinc-800 bg-zinc-950 p-6 overflow-hidden hover:border-white transition">

           <video
  src="/videos/stok.mp4"
  className="h-64 w-full object-cover rounded-2xl"
  muted
  autoPlay
  loop
  playsInline
/>

            <div className="mt-6">

              <h3 className="text-2xl font-semibold">
                AI Supply Chain
              </h3>

              <p className="text-zinc-400 mt-2">
                AI-driven supply chain management with real-time analytics.
              </p>
<div className="flex flex-wrap gap-2 mt-5">
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Next.js
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    TypeScript
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    AI
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Inventory
  </span>

  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
    Dashboard
  </span>
</div>
              <button
                onClick={() => setSelectedProject(3)}
                className="mt-6 text-sm text-white underline underline-offset-4"
              >
                View Case Study →
              </button>

            </div>
          </div>

        </div>
        
      </section>
      <section id="about" className="mx-auto max-w-7xl px-8 py-32 relative z-10">

  <h2 className="text-4xl md:text-6xl font-bold mb-10">
    About Me
  </h2>

  <div className="grid md:grid-cols-2 gap-16 items-start">

    {/* LEFT */}
    <div>

      <p className="text-zinc-400 text-lg leading-relaxed">
        I’m a frontend developer focused on building fast, modern and scalable web applications.
        I enjoy turning complex problems into simple, clean and intuitive interfaces.
      </p>

      <p className="text-zinc-400 text-lg leading-relaxed mt-6">
        I specialize in React, Next.js and TypeScript, and I care deeply about performance,
        UX and visual polish.
      </p>

      <div className="mt-10 flex gap-3 flex-wrap">

        <span className="px-4 py-2 text-sm rounded-full bg-white/10 border border-white/10">
          Next.js
        </span>

        <span className="px-4 py-2 text-sm rounded-full bg-white/10 border border-white/10">
          React
        </span>

        <span className="px-4 py-2 text-sm rounded-full bg-white/10 border border-white/10">
          TypeScript
        </span>

        <span className="px-4 py-2 text-sm rounded-full bg-white/10 border border-white/10">
          Tailwind
        </span>

      </div>

    </div>

    {/* RIGHT */}
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

      <h3 className="text-2xl font-semibold mb-6">
        What I Focus On
      </h3>

      <ul className="space-y-4 text-zinc-400">

        <li>• Clean and scalable UI architecture</li>
        <li>• High performance web apps</li>
        <li>• Smooth user experience</li>
        <li>• Modern design systems</li>

      </ul>

    </div>

  </div>
</section>
<section id="contact" className="mx-auto max-w-7xl px-8 py-32 relative z-10">

  <h2 className="text-4xl md:text-6xl font-bold mb-6">
    Let’s Work Together
  </h2>

  <p className="text-zinc-400 max-w-2xl mb-16">
    Have a project in mind? I’m available for freelance work and collaborations.
    Let’s build something modern and fast together.
  </p>

  <div className="grid md:grid-cols-2 gap-10">

    {/* LEFT - CONTACT INFO */}
    <div className="space-y-6">

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-2">Email</h3>
        <p className="text-zinc-400">seymasihir@gmail.com</p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-2">Availability</h3>
        <p className="text-zinc-400">Open for freelance projects</p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-2">Response Time</h3>
        <p className="text-zinc-400">Usually within 24 hours</p>
      </div>

    </div>

    {/* RIGHT - CTA BOX */}
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-10 flex flex-col justify-between">

      <div>
        <h3 className="text-2xl font-semibold mb-4">
          Start a Project
        </h3>

        <p className="text-zinc-400">
          Send me a message and let’s discuss your project, goals and timeline.
        </p>
      </div>

      <div className="mt-10 space-y-4">

       <button
  onClick={() =>
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=seymasihir@gmail.com",
      "_blank"
    )
  }
  className="w-full px-6 py-4 bg-white text-black rounded-full hover:scale-105 transition"
>
  Send Email
</button>

        <button className="w-full px-6 py-4 border border-zinc-700 rounded-full hover:border-white transition">
          View GitHub
        </button>

      </div>

    </div>

  </div>
</section>

      {/* MODAL */}
{selectedProject !== null && (
  <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6">

    <div className="w-full max-w-5xl h-[85vh] bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col">

      {/* TOP / IMAGE AREA */}
      <div className="h-1/2 bg-zinc-900 relative flex items-center justify-center text-zinc-500">
        <div className="h-full w-full bg-zinc-900">
  <video
    src={
  selectedProject === 1
    ? "/videos/wedding.mp4"
    : selectedProject === 2
    ? "/videos/travel.mp4"
    : "/videos/stok.mp4"
}
    className="h-full w-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  />
</div>

        <button
          onClick={() => setSelectedProject(null)}
          className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-full"
        >
          ✕
        </button>
      </div>

      {/* BOTTOM / CONTENT */}
      <div className="h-1/2 p-10 flex flex-col justify-between">

        <div>
          <h2 className="text-3xl md:text-4xl font-bold">
            {selectedProject === 1
  ? "Wedding Invitation System"
  : selectedProject === 2
  ? "Türkiye Travel OS"
  : "AI Supply Chain"}
          </h2>

          <p className="text-zinc-400 mt-4 max-w-2xl">
            {selectedProject === 1
  ? "QR-based digital invitation system with guest tracking and RSVP management."
  : selectedProject === 2
  ? "AI-powered travel planning platform with smart routing and map integration."
  : "AI-powered supply chain management platform with inventory tracking, demand forecasting and business analytics."}
          </p>

          <div className="flex gap-2 mt-6 flex-wrap">
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10">Next.js</span>
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10">TypeScript</span>
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10">Tailwind</span>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button className="px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition">
            Live Demo
          </button>

          <button className="px-6 py-3 border border-zinc-700 rounded-full hover:border-white transition">
            GitHub
          </button>
        </div>

      </div>

    </div>
  </div>
)}
    </main>
  );
}