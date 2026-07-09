export const resumeUrl = "/Aditya_Verma_Resume.pdf";

export const roles = [
  "MongoDB · Express · React · Node",
  "GenAI-Integrated Web Apps",
  "MERN + LLM API Development",
  "125+ DSA Problems in Java",
];

export const stackLayers = [
  {
    name: "MongoDB",
    tag: "DATABASE",
    detail: "Schema design, aggregation pipelines, and Atlas-hosted data for MERN apps.",
  },
  {
    name: "Express.js",
    tag: "SERVER",
    detail: "REST APIs, middleware, and route architecture powering the backend.",
  },
  {
    name: "React.js",
    tag: "UI LAYER",
    detail: "Component-driven interfaces, hooks, and state management.",
  },
  {
    name: "Node.js",
    tag: "RUNTIME",
    detail: "Server-side JavaScript runtime tying the stack together.",
  },
  {
    name: "GenAI / LLM APIs",
    tag: "+ADDED",
    detail: "OpenAI API integration, prompt engineering, and AI chatbot / AI-assisted features.",
    highlight: true,
  },
];

export const stats = [
  { value: "125+", label: "DSA PROBLEMS (JAVA)" },
  { value: "3", label: "PROJECTS SHIPPED" },
  { value: "2", label: "INTERNSHIPS" },
  { value: "MERN", label: "DUCAT CERTIFIED" },
];

export const quickFacts = [
  { label: "LOCATION", value: "Ghaziabad, NCR" },
  { label: "DEGREE", value: "B.Tech, CSE & IT" },
  { label: "COLLEGE_YEARS", value: "2022 – 2026" },
  { label: "CERT", value: "DUCAT MERN Full Stack" },
];

export const experience = [
  {
    role: "Software Developer Intern (SDE Intern)",
    org: "Bluestock Fintech",
    date: "DEC 15, 2025 – FEB 15, 2026",
    desc: "Built dynamic and responsive stock market dashboard interfaces using React.js, enhancing real-time data visualization. Integrated live market APIs to display stock indices and financial data with optimized rendering performance.",
    tags: ["React.js", "Live Market APIs", "Fintech", "Real-Time Data"],
  },
  {
    role: "UI/UX Designer & Web Development Intern",
    org: "Corizo",
    date: "JUN 5, 2025 – AUG 5, 2025",
    desc: "Collaborated with a cross-functional team of developers, designers, and mentors to plan, design, and build responsive web interfaces. Reduced load times by 15% through code minification, image optimization, and lazy loading, and translated UI/UX wireframes into high-quality React.js components.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "UI/UX", "Performance"],
  },
];

export const skillGroups = [
  {
    icon: "{}",
    title: "Frontend",
    accent: "teal" as const,
    chips: ["React.js", "Redux", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    icon: "◇",
    title: "Backend",
    accent: "amber" as const,
    chips: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    icon: "✦",
    title: "GenAI / LLM Integration",
    accent: "teal" as const,
    chips: ["LLM APIs (OpenAI API)", "Prompt Engineering", "AI Chatbot Development", "AI Integration"],
  },
  {
    icon: "λ",
    title: "Languages & DSA",
    accent: "amber" as const,
    chips: ["Java (OOPs)", "DSA (125+ LeetCode)", "SQL", "DBMS", "OS"],
  },
  {
    icon: "◆",
    title: "Tools",
    accent: "teal" as const,
    chips: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
];

export const projects = [
  {
    index: "01 / FINANCE",
    title: "BudgetIQ",
    desc: "A fully responsive personal finance tracking platform with dashboards for income, expenses, and budgeting analytics. Boosted the responsiveness score by 35% through optimized layout shifts and efficient state management, with Chart.js powering real-time spending insights.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Chart.js"],
    category: "Frontend",
    live: "https://budget-iq-3.vercel.app/",
    code: "",
  },
  {
    index: "02 / GAME",
    title: "Madchess",
    desc: "A browser-based chess app with full move validation and an interactive board — built for smooth, real-time play.",
    tags: ["React", "JavaScript"],
    category: "Frontend",
    live: "",
    code: "",
  },
  {
    index: "03 / HEALTH + AI",
    title: "Titan AI-Powered Health Tracker",
    desc: "A full-stack health tracking platform with medical report upload, AI-based insights, and personalized dashboards. Implemented secure authentication, cloud database storage, and protected routes with Supabase, plus interactive charts for health trends in a responsive PWA.",
    tags: ["React", "TypeScript", "Supabase", "AI Insights"],
    category: "GenAI",
    live: "https://my-health-scribe.vercel.app/",
    code: "",
  },
];

export const contactInfo = {
  email: "madhavverma7385@gmail.com",
  phone: "+91 99584 03698",
  linkedin: "https://www.linkedin.com/in/aditya-verma-009019266",
  linkedinLabel: "linkedin.com/in/aditya-verma-009019266",
  location: "Ghaziabad, India",
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

// Command palette actions (Cmd/Ctrl + K)
export const commands = [
  { label: "Go to Home", href: "#home" },
  { label: "Go to About", href: "#about" },
  { label: "Go to Experience", href: "#experience" },
  { label: "Go to Skills", href: "#skills" },
  { label: "Go to Projects", href: "#projects" },
  { label: "Go to Contact", href: "#contact" },
  { label: "Download Resume", href: resumeUrl },
  { label: "Email Aditya", href: `mailto:${contactInfo.email}` },
  { label: "Open LinkedIn", href: contactInfo.linkedin },
];
