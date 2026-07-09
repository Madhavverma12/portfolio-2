"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { contactInfo } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Message can't be empty";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;

    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <section
      id="contact"
      className="py-[120px] pb-[100px] bg-surface border-t border-borderSoft relative z-10"
    >
      <div className="max-w-[1180px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-[60px]">
        <Reveal>
          <div>
            <div className="font-mono text-[0.78rem] tracking-wide text-teal flex items-center gap-2.5 mb-[18px]">
              <span className="w-5 h-px bg-teal inline-block" /> $ curl contact --info
            </div>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] mb-3.5">
              Let&apos;s Connect
            </h2>
            <p className="text-muted max-w-[560px] mb-9 text-[1.02rem]">
              Open to fresher full-stack / MERN developer roles — reach out
              directly or send a message.
            </p>

            <div className="flex flex-col">
              <div className="flex items-center gap-4 py-[18px] border-b border-borderSoft">
                <div className="w-9 h-9 rounded-lg bg-teal/15 text-teal flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <a href={`mailto:${contactInfo.email}`} className="font-mono text-[0.92rem] text-primary">
                    {contactInfo.email}
                  </a>
                  <small className="block font-mono text-[0.72rem] text-dim">EMAIL</small>
                </div>
              </div>
              <div className="flex items-center gap-4 py-[18px] border-b border-borderSoft">
                <div className="w-9 h-9 rounded-lg bg-teal/15 text-teal flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <a href="tel:+919958403698" className="font-mono text-[0.92rem] text-primary">
                    {contactInfo.phone}
                  </a>
                  <small className="block font-mono text-[0.72rem] text-dim">PHONE</small>
                </div>
              </div>
              <div className="flex items-center gap-4 py-[18px] border-b border-borderSoft">
                <div className="w-9 h-9 rounded-lg bg-teal/15 text-teal flex items-center justify-center shrink-0">
                  <Linkedin size={16} />
                </div>
                <div>
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[0.92rem] text-primary"
                  >
                    {contactInfo.linkedinLabel}
                  </a>
                  <small className="block font-mono text-[0.72rem] text-dim">LINKEDIN</small>
                </div>
              </div>
              <div className="flex items-center gap-4 py-[18px]">
                <div className="w-9 h-9 rounded-lg bg-teal/15 text-teal flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="font-mono text-[0.92rem] text-primary">
                    {contactInfo.location}
                  </span>
                  <small className="block font-mono text-[0.72rem] text-dim">LOCATION</small>
                </div>
              </div>
            </div>
            <p className="mt-7 font-mono text-[0.78rem] text-dim border-l-2 border-amber pl-4 py-2.5">
              Heads up: the LinkedIn handle and photo filename still say
              &quot;Aditya&quot; — worth updating to match your name before this
              goes live.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-[0.76rem] text-dim">
                NAME
              </label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="bg-elevated border border-border rounded-lg px-3.5 py-3 text-[0.94rem] focus:outline-none focus:border-teal transition-colors"
              />
              {errors.name && <span className="text-amber text-xs font-mono">{errors.name}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-[0.76rem] text-dim">
                EMAIL
              </label>
              <input
                id="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="bg-elevated border border-border rounded-lg px-3.5 py-3 text-[0.94rem] focus:outline-none focus:border-teal transition-colors"
              />
              {errors.email && <span className="text-amber text-xs font-mono">{errors.email}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[0.76rem] text-dim">
                MESSAGE
              </label>
              <textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What would you like to talk about?"
                rows={5}
                className="bg-elevated border border-border rounded-lg px-3.5 py-3 text-[0.94rem] resize-y focus:outline-none focus:border-teal transition-colors"
              />
              {errors.message && <span className="text-amber text-xs font-mono">{errors.message}</span>}
            </div>
            <button
              type="submit"
              className="self-start mt-1.5 px-6 py-[13px] rounded-md font-semibold text-[0.94rem] bg-teal text-[#062119] transition-transform hover:-translate-y-0.5"
            >
              Send Message →
            </button>
          </form>
        </Reveal>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-7 left-1/2 bg-elevated border border-teal text-primary px-[22px] py-3 rounded-lg font-mono text-[0.84rem] z-[200]"
          >
            Message ready — opening your email client…
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
