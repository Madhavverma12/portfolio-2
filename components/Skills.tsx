import Reveal from "./Reveal";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-[120px] bg-surface border-y border-borderSoft relative z-10"
    >
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal>
          <div className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]">
            <span className="w-5 h-px bg-teal inline-block" /> $ npm list --depth=0
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] mb-3.5">
            Skills & Technologies
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-[560px] mb-14 text-[1.02rem]">
            The stack I ship with, and what I&apos;m layering on top of it.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="p-7 border border-border rounded-xl bg-elevated transition-all hover:border-teal hover:-translate-y-1">
                <div className="flex items-center gap-2.5 mb-[18px]">
                  <div
                    className={`w-[34px] h-[34px] rounded-lg flex items-center justify-center font-mono text-[0.9rem] ${
                      group.accent === "teal"
                        ? "bg-teal/15 text-teal"
                        : "bg-amber/15 text-amber"
                    }`}
                  >
                    {group.icon}
                  </div>
                  <h3 className="font-display text-[1.1rem]">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.chips.map((chip) => (
                    <span key={chip} className="chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
