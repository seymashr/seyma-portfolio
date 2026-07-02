"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Wedding Invitation System",
    subtitle: "Next.js • QR System • Admin Panel",
    tag: "Production",
    video: "/videos/wedding.mp4",
  },
  {
    title: "Türkiye Travel OS",
    subtitle: "AI Planner • Prisma • Maps",
    tag: "AI Project",
    video: "/videos/travel.mp4",
  },
  {
  title: "AI Supply Chain",
  subtitle: "AI • Inventory • Analytics",
  tag: "Enterprise",
  video: "/videos/stok.mp4",
}
];

export default function LivePreview() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const duration = 4000;

  // Auto switch
  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % projects.length);
    }, duration);

    return () => clearInterval(interval);
  }, [paused]);

  // Progress bar
  useEffect(() => {
    if (paused) return;

    setProgress(0);
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / duration) * 100, 100));
    }, 50);

    return () => clearInterval(interval);
  }, [index, paused]);

  return (
    <div
      className="h-[520px] w-[420px] rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-black/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* TOP BADGE */}
      <div className="absolute top-4 left-4 z-10">
        <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-zinc-300">
          {projects[index].tag}
        </span>
      </div>

      {/* CONTENT */}
<div className="flex-1 p-6 flex flex-col">
  <AnimatePresence mode="wait">
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col h-full"
    >
      <div className="overflow-hidden rounded-2xl border border-zinc-800">
        <video
          key={projects[index].video}
          src={projects[index].video}
          autoPlay
          muted
          loop
          playsInline
          className="h-64 w-full object-cover"
        />
      </div>

      <p className="mt-5 text-zinc-500 text-xs uppercase tracking-widest">
        Live Project
      </p>

      <h2 className="mt-2 text-2xl font-bold text-white">
        {projects[index].title}
      </h2>

      <p className="mt-2 text-sm text-zinc-400">
        {projects[index].subtitle}
      </p>
    </motion.div>
  </AnimatePresence>
</div>

      {/* PROGRESS BAR */}
      <div className="h-1 w-full bg-zinc-800">
        <div
          className="h-full bg-white transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* DOTS + CONTROLS */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "bg-white w-6" : "bg-zinc-600 w-2"
              }`}
            />
          ))}
        </div>

        <p className="text-xs text-zinc-500">
          {index + 1}/{projects.length}
        </p>
      </div>
    </div>
  );
}