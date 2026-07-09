import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-[120px] relative z-10">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal>
          <div className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]">
            <span className="w-5 h-px bg-teal inline-block" /> $ ls experience/
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] mb-3.5">
            Experience
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-[560px] mb-14 text-[1.02rem]">
            Internships that shaped how I build.
          </p>
        </Reveal>

        <div className="relative pl-9">
          <div className="absolute left-[6px] top-1.5 bottom-1.5 w-px bg-border" />
          {experience.map((item, i) => (
            <Reveal key={item.org} delay={i * 0.1}>
              <div className="relative pb-14 last:pb-0">
                <div className="absolute -left-9 top-1 w-[13px] h-[13px] rounded-full bg-base border-2 border-teal" />
                <div className="font-mono text-dim text-[0.78rem] mb-1.5 tracking-wide">
                  {item.date}
                </div>
                <div className="font-display text-[1.3rem] mb-0.5">
                  {item.role}
                </div>
                <div className="text-teal font-mono text-[0.9rem] mb-3.5">
                  {item.org}
                </div>
                <p className="text-muted max-w-[640px] mb-4">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-7 font-mono text-[0.78rem] text-dim border-l-2 border-amber pl-4 py-2.5">
          Note: exact internship dates aren&apos;t reflected yet — send them
          over and I&apos;ll slot them in.
        </p>
      </div>
    </section>
  );
}
