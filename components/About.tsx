import Image from "next/image";
import Reveal from "./Reveal";
import { quickFacts } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="py-[120px] bg-surface border-y border-borderSoft relative z-10"
    >
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal>
          <div className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]">
            <span className="w-5 h-px bg-teal inline-block" /> $ cat about.md
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] mb-3.5">
            About Me
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-[560px] mb-14 text-[1.02rem]">
            Get to know the person behind the stack.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
          <Reveal>
            <div>
              <div className="relative rounded-[14px] overflow-hidden border border-border">
                <Image
                  src="https://portfolio-zeta-six-50.vercel.app/assets/Aditya%20proffeional-FuI4Lczi.jpg"
                  alt="Aditya Verma"
                  width={500}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base/70" />
              </div>
              <div className="mt-[26px] font-mono text-[0.84rem] border border-border rounded-[10px] overflow-hidden">
                {quickFacts.map((f, i) => (
                  <div
                    key={f.label}
                    className={`flex justify-between px-4 py-3 ${
                      i !== quickFacts.length - 1 ? "border-b border-borderSoft" : ""
                    }`}
                  >
                    <span className="text-dim">{f.label}</span>
                    <span className="text-primary text-right">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="text-muted mb-[18px] text-[1.02rem]">
                <strong className="text-primary">
                  I&apos;m a full-stack MERN developer
                </strong>{" "}
                who graduated in 2026 from Ajay Kumar Garg Engineering College,
                Ghaziabad. My work sits at the intersection of solid frontend
                craft and growing backend depth — React and Next.js on the
                surface, Node.js and MongoDB underneath.
              </p>
              <p className="text-muted mb-[18px] text-[1.02rem]">
                Alongside shipped projects like{" "}
                <strong className="text-primary">BudgetIQ</strong>,{" "}
                <strong className="text-primary">Madchess</strong>, and the{" "}
                <strong className="text-primary">Titan AI Health Tracker</strong>,
                I&apos;ve been integrating GenAI and LLM APIs into web apps —
                moving from purely deterministic features toward AI-assisted
                ones.
              </p>
              <p className="text-muted mb-[18px] text-[1.02rem]">
                I&apos;ve also solved{" "}
                <strong className="text-primary">
                  125+ data structures & algorithms problems in Java
                </strong>
                , and hold a{" "}
                <strong className="text-primary">
                  DUCAT MERN Full Stack certification
                </strong>
                . Currently open to fresher full-stack / MERN developer roles.
              </p>

              <div className="mt-[30px] p-[22px] border border-border rounded-xl bg-elevated">
                <div className="font-display text-[1.1rem] mb-1">
                  B.Tech — Computer Science & IT
                </div>
                <div className="text-amber font-mono text-[0.86rem] mb-0.5">
                  Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad
                </div>
                <div className="text-dim font-mono text-[0.82rem]">
                  CLASS OF 2026
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
