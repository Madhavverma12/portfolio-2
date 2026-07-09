"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stackLayers } from "@/lib/data";

const offsets = [
  { x: -14, y: -6 },
  { x: 10, y: 0 },
  { x: -10, y: 0 },
  { x: 14, y: 6 },
  { x: 0, y: -10 },
];

export default function StackVisual() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="relative h-[340px] md:h-[420px] flex flex-col items-center justify-center">
      {stackLayers.map((layer, i) => {
        const isLast = i === stackLayers.length - 1;
        const width = isLast ? "70%" : `${88 + i * 4}%`;
        return (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
            whileHover={{ x: offsets[i].x, y: offsets[i].y - 4, scale: 1.02 }}
            onClick={() => setExpanded(expanded === i ? null : i)}
            style={{ width, zIndex: isLast ? 6 : stackLayers.length - i, marginTop: isLast ? 18 : 0, marginBottom: isLast ? 0 : -12 }}
            className={`relative cursor-pointer rounded-[10px] border px-[22px] py-4 font-mono text-[0.88rem] flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.35)] bg-gradient-to-br from-elevated to-surface transition-colors ${
              layer.highlight
                ? "border-teal shadow-glow bg-gradient-to-br from-teal/15 to-teal/5"
                : "border-border"
            }`}
          >
            <span className={layer.highlight ? "text-teal font-medium" : "text-primary font-medium"}>
              {layer.name}
            </span>
            <span className="text-dim text-[0.72rem] tracking-wide">{layer.tag}</span>

            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-elevated2 border border-border rounded-lg px-4 py-3 text-xs text-muted font-body z-20 shadow-xl"
                >
                  {layer.detail}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
      <p className="mt-8 text-[0.7rem] font-mono text-dim text-center">
        Click a layer to see what it does · hover to see the stack explode
      </p>
    </div>
  );
}
