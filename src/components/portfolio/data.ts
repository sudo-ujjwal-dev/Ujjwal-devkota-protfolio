import projectQuantum from "@/assets/project-quantum.jpg";
import project2 from "@/assets/project-2.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SKILLS = [
  { name: "HTML", level: 95, icon: "html" },
  { name: "CSS", level: 92, icon: "css" },
  { name: "JavaScript", level: 90, icon: "js"},
  { name: "React", level: 88, icon: "react" },
  { name: "Node.js", level: 82, icon: "node" },
  { name: "Express.js", level: 80, icon: "express" },
  { name: "MySQL", level: 78, icon: "mysql" },
  { name: "Prisma", level: 70, icon: "prisma" },
  { name: "Git", level: 85, icon: "git" },
  { name: "GitHub", level: 88, icon: "github" },
  { name: "Rest APIs", level: 50, icon: "api" },
] as const;

export const PROJECTS = [
  {
    title: "Face Detection Using Python OpenCV",
    description: "A computer vision app that detects faces in real time using Python and OpenCV.",
    image: project2,
    tech: ["Python", "OpenCV"],
    github: "https://github.com/sudo-ujjwal-dev/face-detection-opencv",
    demo: null,
  },
  {
    title: "UD Project Manager",
    description: "A full-stack project management platform for teams to create projects, assign and track tasks, collaborate through comments, manage members, and receive notifications through a modern Kanban-style interface.",
    image: "https://www.sweetprocess.com/wp-content/uploads/2022/08/Project-Management-Tool.png",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    github: "https://github.com/sudo-ujjwal-dev/ud-project-manager",
    demo: "https://ud-project-manager-production.up.railway.app/",
  },
  {
    title: "Nocturne Studio",
    description: "A full-featured e-commerce storefront with product browsing, cart, and checkout flows built as part of the CodeAlpha internship program.",
    image: project4,
    tech: ["HTML/CSS/JS", "Node.js", "Express", "Prisma", "MySQL"],
    github: "https://github.com/sudo-ujjwal-dev/CodeAlpha_nocturne-studio_Ecommerce",
    demo: "https://nocturne-studio-1.onrender.com/",
  },
  {
    title: "Luna Brew Cafe",
    description: "A full-stack cafe website and management system with an online menu, orders, table reservations, customer accounts, moderated reviews, and an admin dashboard with notifications. Built as a portfolio demo for a fictional cafe in Pokhara.",
    image: project5,
    tech: ["Next.js", "Prisma", "MySQL", "Tailwind CSS"],
    github: "https://github.com/sudo-ujjwal-dev/Luna-Brew-Cafe",
    demo: "https://luna-brew-cafe.vercel.app/",
  },
  {
    title: "UD Linux Terminal",
    description: "A command-line style interface emulating Linux terminal commands and workflows.",
    image: project6,
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sudo-ujjwal-dev/Ujjwal_Terminal",
    demo: null,
  },
  {
    title: "Quantum Noise Detective",
    description: "Compares ideal quantum circuit simulations with noisy ones in Qiskit AerSimulator, testing bit-flip and depolarizing noise to show how errors change measurement results. Developed as part of Qiskit Fall Fest 2026 in Pokhara.",
    image: projectQuantum,
    tech: ["Python", "Qiskit", "Qiskit Aer", "Matplotlib"],
    github: "https://github.com/sudo-ujjwal-dev/quantum-noise-detection",
    demo: "https://github.com/sudo-ujjwal-dev/quantum-noise-detection/blob/main/Noise_Detection.ipynb",
    demoLabel: "View Notebook",
  },
];

export const EDUCATION = [
  {
    year: "2023 — 2024",
    title: "Self-taught Web Development",
    org: "Online & Open Source",
    detail: "Built the JavaScript, React and Node.js foundation through projects, docs, and open source.",
  },
  {
    year: "2025 — 2026",
    title: "Higher Secondary Completion",
    org: "Management + Computer Science stream",
    detail: "Completed higher secondary education with a mix of management and computer science subjects.",
  },
  {
    year: "2026",
    title: "Joined Bachelor's Degree in BCSIT",
    org: "Pokhara University (PoU)",
    detail: "Began a Bachelor's degree in Computer Science and Information Technology (BCSIT).",
  },
  {
    year: "Present",
    title: "Seeking remote work",
    org: "Working from home",
    detail: "Looking for relatable remote opportunities while continuing to learn and ship projects.",
  },
];

export const TYPING_ROLES = [
  "Full-Stack Developer",
  "React Engineer",
  "Node.js Developer",
  "Tech Enthusiast",
  "Open Source Contributor",
];
