import React from 'react';
import { 
  Rocket, Briefcase, Smartphone, GraduationCap, School, Bot, Brain,
  TrafficCone, Zap, Terminal, Calendar, Wrench, Shield, Trophy, Star, TrendingUp
} from 'lucide-react';

export const personalInfo = {
  name: "Abhishek Meena",
  title: "Founder @ NavisLabs",
  subtitle: "NST '27 CSE Undergrad · AI/ML Specialisation · ARSD",
  tagline: "Building AI that decides which work matters.",
  location: "Bengaluru, Karnataka, India",
  bio: "Builder of Navis AI — the Strategic Meta-Layer that sits in every meeting, reads every email, and asks you the questions your executive coach would ask. 43 beta users, NPS 60, 70% WAU — zero marketing spend.",
  email: "Abhishek Meena.m23csai@nst.rishihood.edu.in",
  phone: "+91 86967 53044",
  links: {
    linkedin: "https://www.linkedin.com/in/abhishek-528a4b221/",
    github: "https://github.com/A-cpu-rg",
    twitter: "https://twitter.com/Abhishek MeenaBa67565",
    youtube: "https://www.youtube.com/@Abhishek Meenanst/videos",
    startup: "https://n-avis.live",
  },
};

export const navisStats = [
  { label: "Beta Users", value: "43", suffix: "", color: "#f97316" },
  { label: "Weekly Active Rate", value: "70", suffix: "%", color: "#8b5cf6" },
  { label: "NPS Score", value: "60", suffix: "", color: "#06b6d4" },
  { label: "Marketing Spend", value: "₹0", suffix: "", color: "#10b981" },
];

export const experience = [
  {
    role: "Co-Founder",
    company: "NavisLabs",
    type: "Full-time",
    period: "Nov 2025 – Present",
    duration: "6 mos",
    location: "Bengaluru, Karnataka · Hybrid",
    description:
      "Building Navis AI — the Strategic Meta-Layer above the execution layer. Connected to Gmail, Slack, and calendar; joins meetings live; reverse-prompts founders when they drift from goals.",
    skills: ["AI/ML", "Product", "Full-Stack", "Node.js", "Python"],
    color: "#f97316",
    icon: <Rocket size={14} />,
  },
  {
    role: "Back End Developer Intern",
    company: "Acorns",
    type: "Internship",
    period: "Jun 2025 – Jul 2025",
    duration: "2 mos",
    location: "California · Remote",
    description:
      "Built and optimised RESTful APIs using Node.js and FastAPI. Contributed to backend architecture, database integration, and authentication systems in a fintech environment.",
    skills: ["Node.js", "FastAPI", "REST APIs", "Authentication", "PostgreSQL"],
    color: "#06b6d4",
    icon: <Briefcase size={14} />,
  },
  {
    role: "React Native & Full-Stack Developer",
    company: "Parnets Digital Advertisements",
    type: "Internship",
    period: "Jan 2025 – Jun 2025",
    duration: "6 mos",
    location: "Bengaluru, Karnataka · On-site",
    description:
      "Full-Stack and iOS development across multiple live products. Worked on React Native mobile applications and full-stack web features.",
    skills: ["React Native", "iOS", "Full-Stack", "JavaScript", "TypeScript"],
    color: "#8b5cf6",
    icon: <Smartphone size={14} />,
  },
];

export const education = [
  {
    institution: "Newton School of Technology",
    degree: "Bachelor's degree, Computer Science",
    period: "Aug 2023 – Jun 2027",
    grade: null,
    skills: ["JavaScript", "React.js", "Python", "AI/ML", "DSA", "+13 more"],
    icon: <GraduationCap size={32} strokeWidth={1.5} />,
  },
  {
    institution: "Jyotiba Fule Sr. Sec. School, Bandikui, Dausa",
    degree: "Senior Secondary",
    period: "Completed",
    grade: "90%",
    skills: ["Team Management", "CR"],
    icon: <School size={32} strokeWidth={1.5} />,
  },
];

export const projects = [
  {
    name: "HireAI Voice Agent",
    description:
      "Voice AI hiring agent with full-stack workflow — Web → Agent → Backend → Decision. End-to-end AI-powered recruitment automation.",
    tags: ["TypeScript", "Next.js", "AI Agents", "Prisma", "LLMs", "Fullstack"],
    github: "https://github.com/A-cpu-rg/HireAI-Voice-agent",
    color: "#f97316",
    icon: <Bot size={20} strokeWidth={1.75} />,
    highlight: true,
  },
  {
    name: "Navis AI",
    description:
      "The Strategic Meta-Layer for knowledge workers. 43 beta users, NPS 60, 70% WAU. Email + Slack + Calendar + Meetings → one intelligence loop.",
    tags: ["AI/ML", "Next.js", "Python", "FastAPI", "Claude API", "Recall.ai"],
    github: "https://n-avis.live",
    color: "#8b5cf6",
    icon: <Brain size={20} strokeWidth={1.75} />,
    highlight: true,
    live: "https://n-avis.live",
  },
  {
    name: "Smart Traffic Anomaly Detection",
    description:
      "Vision Transformers + Isolation Forest to detect accidents, congestion, and unusual traffic patterns from video data.",
    tags: ["Python", "PyTorch", "Computer Vision", "Deep Learning", "ViT"],
    github: "https://github.com/A-cpu-rg/Aiml-Project1",
    color: "#10b981",
    icon: <TrafficCone size={20} strokeWidth={1.75} />,
    highlight: false,
  },
  {
    name: "Predict-Event",
    description:
      "Real-time AI-powered incident intelligence platform using NLP, WebSockets, and modern full-stack architecture with live dashboard.",
    tags: ["TypeScript", "React", "NLP", "MongoDB", "WebSockets", "AI"],
    github: "https://github.com/A-cpu-rg/Predict-Event-",
    color: "#06b6d4",
    icon: <Zap size={20} strokeWidth={1.75} />,
    highlight: false,
  },
  {
    name: "Mini OS Project",
    description:
      "Custom C-based command-line OS simulation with memory management and shell interface. Systems programming from scratch.",
    tags: ["C", "Shell", "OS", "Memory Management", "Systems"],
    github: "https://github.com/A-cpu-rg/Mini-OS-Project",
    color: "#ec4899",
    icon: <Terminal size={20} strokeWidth={1.75} />,
    highlight: false,
  },
  {
    name: "Wall Calendar",
    description:
      "Interactive wall calendar with date range selection, tagged notes, analytics, and responsive UI with smooth animations.",
    tags: ["Next.js", "TypeScript", "React", "Animations", "Frontend"],
    github: "https://github.com/A-cpu-rg/wall-calendar-",
    color: "#f59e0b",
    icon: <Calendar size={20} strokeWidth={1.75} />,
    highlight: false,
  },
  {
    name: "DevOps CI/CD Pipeline",
    description:
      "Full-stack DevOps project with CI/CD pipelines, automated testing, and cloud deployment using GitHub Actions, AWS EC2, and Render.",
    tags: ["DevOps", "GitHub Actions", "AWS EC2", "CI/CD", "Node.js"],
    github: "https://github.com/A-cpu-rg/Dev-ops",
    color: "#14b8a6",
    icon: <Wrench size={20} strokeWidth={1.75} />,
    highlight: false,
  },
  {
    name: "ML Intrusion Detection System",
    description:
      "Machine Learning-based IDS for network security — detecting anomalies and intrusion patterns using classical and deep ML approaches.",
    tags: ["Python", "Machine Learning", "Security", "Jupyter", "Scikit-learn"],
    github: "https://github.com/A-cpu-rg/Machine-Learning-Based-Intrusion-Detection-System-IDS-",
    color: "#ef4444",
    icon: <Shield size={20} strokeWidth={1.75} />,
    highlight: false,
  },
];

export const skills = [
  { name: "TypeScript / JavaScript", level: 90, category: "Languages" },
  { name: "Python", level: 85, category: "Languages" },
  { name: "C / Systems", level: 70, category: "Languages" },
  { name: "React.js / Next.js", level: 92, category: "Frontend" },
  { name: "React Native", level: 80, category: "Frontend" },
  { name: "Node.js", level: 88, category: "Backend" },
  { name: "FastAPI", level: 82, category: "Backend" },
  { name: "REST APIs / GraphQL", level: 85, category: "Backend" },
  { name: "Machine Learning", level: 78, category: "AI/ML" },
  { name: "Deep Learning / PyTorch", level: 72, category: "AI/ML" },
  { name: "LLMs / AI Agents", level: 85, category: "AI/ML" },
  { name: "Computer Vision", level: 70, category: "AI/ML" },
  { name: "PostgreSQL / MongoDB", level: 80, category: "Database" },
  { name: "Prisma ORM", level: 82, category: "Database" },
  { name: "AWS / Cloud", level: 72, category: "DevOps" },
  { name: "Docker / CI/CD", level: 75, category: "DevOps" },
];

export const achievements = [
  {
    icon: <Trophy size={28} strokeWidth={1.5} />,
    title: "VibeCon India Round 2",
    desc: "Made it to Round 2 of VibeCon India by Emergent Labs, YCombinator & Anthropic AI",
    color: "#f97316",
  },
  {
    icon: <Rocket size={28} strokeWidth={1.5} />,
    title: "YC S26 Applicant",
    desc: "Applied to Y Combinator with Navis AI — live product, NPS 60, strong traction",
    color: "#8b5cf6",
  },
  {
    icon: <Star size={28} strokeWidth={1.5} />,
    title: "GitHub Achievements",
    desc: "Pull Shark · YOLO · Quickdraw — 76+ public repositories",
    color: "#06b6d4",
  },
  {
    icon: <TrendingUp size={28} strokeWidth={1.5} />,
    title: "NPS 60 at Beta",
    desc: "Achieved NPS 60 with 43 beta users — surpassing B2B benchmark of 40+ with zero marketing",
    color: "#10b981",
  },
];
