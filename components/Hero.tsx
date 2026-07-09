"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useTypedText } from "@/lib/useTypedText";
import { roles, stats, resumeUrl } from "@/lib/data";
import StackVisual from "./StackVisual";

export default function Hero() {
  const typed = useTypedText(roles);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-[140px] pb-20 relative z-10"
    >
      <div className="max-w-[1180px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]"
          >
            <span className="w-5 h-px bg-teal inline-block" /> $ whoami
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-semibold text-[2.6rem] md:text-[4.2rem] leading-[1.05] mb-5"
          >
            Aditya Verma —<br />
            <span className="text-teal">Full-Stack</span> Developer
          </motion.h1>

          <div className="font-mono text-base md:text-xl text-amber mb-[26px] min-h-[1.6em]">
            {typed}
            <span className="inline-block w-[9px] bg-amber ml-0.5 animate-blink">&nbsp;</span>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted max-w-[520px] mb-[34px] text-[1.02rem]"
          >
            B.Tech CSE & IT graduate (2026) from AKGEC Ghaziabad. I build MERN
            applications and layer GenAI / LLM API features on top of them —
            with 125+ DSA problems solved in Java along the way.
          </motion.p>

          <div className="flex gap-4 flex-wrap mb-12">
            <a
              href="#projects"
              className="px-6 py-[13px] rounded-md font-semibold text-[0.94rem] bg-teal text-[#062119] inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(51,214,166,0.25)]"
            >
              View Projects →
            </a>
            <a
              href="#contact"
              className="px-6 py-[13px] rounded-md font-semibold text-[0.94rem] border border-border text-primary inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-amber hover:text-amber"
            >
              Get In Touch
            </a>
            <a
              href={resumeUrl}
              download="Aditya_Verma_Resume.pdf"
              className="px-6 py-[13px] rounded-md font-semibold text-[0.94rem] border border-border text-primary inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="flex gap-10 flex-wrap">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
              >
                <b className="block font-display text-[1.6rem] text-primary">{s.value}</b>
                <span className="font-mono text-[0.74rem] text-dim tracking-wide">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <StackVisual />
      </div>
    </section>
  );
}
