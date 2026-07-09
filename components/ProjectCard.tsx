"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Project = {
  index: string;
  title: string;
  desc: string;
  tags: string[];
  live: string;
  code: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ scale: 1.02 }}
      className="border border-border rounded-2xl overflow-hidden bg-elevated flex flex-col transition-colors hover:border-teal"
    >
      <div className="px-6 pt-[26px]">
        <div className="font-mono text-dim text-[0.78rem] mb-3.5">
          {project.index}
        </div>
        <h3 className="font-display text-[1.25rem] mb-2.5">{project.title}</h3>
        <p className="text-muted text-[0.92rem] mb-4.5">{project.desc}</p>
      </div>
      <div className="px-6 flex flex-wrap gap-1.5 mb-[22px]">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto border-t border-borderSoft px-6 py-4 flex gap-[18px] font-mono text-[0.8rem] text-dim">
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-teal transition-colors"
          >
            Live ↗
          </a>
        ) : (
          <span className="text-dim/50 cursor-not-allowed">Live ↗</span>
        )}
        {project.code ? (
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-teal transition-colors"
          >
            Code ↗
          </a>
        ) : (
          <span className="text-dim/50 cursor-not-allowed">Code ↗</span>
        )}
      </div>
    </motion.div>
  );
}
