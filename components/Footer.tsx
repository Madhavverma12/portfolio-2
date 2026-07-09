export default function Footer() {
  return (
    <footer className="py-8 text-center font-mono text-[0.78rem] text-dim relative z-10">
      © {new Date().getFullYear()} Aditya Verma. Built with Next.js, TypeScript
      & Framer Motion.
    </footer>
  );
}
