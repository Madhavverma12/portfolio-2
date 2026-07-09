"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

const categories = ["All", "Frontend", "GenAI"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="py-[120px] relative z-10">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal>
          <div className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]">
            <span className="w-5 h-px bg-teal inline-block" /> $ git log --oneline
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] mb-3.5">
            Featured Projects
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-[560px] mb-8 text-[1.02rem]">
            Things I&apos;ve built end-to-end.
          </p>
        </Reveal>

        <div className="flex gap-2.5 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-mono text-[0.8rem] px-4 py-2 rounded-full border transition-colors ${
                filter === cat
                  ? "bg-teal text-base border-teal"
                  : "border-border text-muted hover:border-teal hover:text-teal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[26px]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-7 font-mono text-[0.78rem] text-dim border-l-2 border-amber pl-4 py-2.5">
          Project descriptions are best-effort based on what I know — send me
          the real one-liners (and live/repo links) and I&apos;ll drop them
          straight in.
        </p>
      </div>
    </section>
  );
}
