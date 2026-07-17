import { TimelineEntry } from "@/types";

// Sourced only from the CV: education timeframe (2022-2026),
// coursework progression, projects, and the 2025 achievement.
export const timeline: TimelineEntry[] = [
  {
    year: "2022",
    title: "Started the Software Engineering Journey",
    summary:
      "Began the Bachelor of Software Engineering program at Nguyen Tat Thanh University and learned programming fundamentals.",
    milestones: [
      { label: "Enrolled in Software Engineering at Nguyen Tat Thanh University" },
      { label: "Learned programming fundamentals" },
    ],
    technologies: [],
    projectSlugs: [],
  },
  {
    year: "2023",
    title: "Building Computer Science Foundations",
    summary:
      "Studied the core computer science subjects that underpin full-stack development, then shipped a first real front-end project.",
    milestones: [
      { label: "Studied Object-Oriented Programming" },
      { label: "Studied Data Structures & Algorithms" },
      { label: "Studied Database Systems" },
      { label: "Built the Flower E-commerce Website (Sep 2023 – Nov 2023)" },
    ],
    technologies: ["oop", "html5", "css3", "javascript"],
    projectSlugs: ["flower-ecommerce-website"],
  },
  {
    year: "2024",
    title: "Growing as a Full-Stack Developer",
    summary:
      "Built academic projects and improved front-end and back-end development skills ahead of the two major full-stack builds in 2025.",
    milestones: [
      { label: "Built academic projects" },
      { label: "Improved front-end development skills" },
      { label: "Improved back-end development skills" },
    ],
    technologies: [],
    projectSlugs: [],
  },
  {
    year: "2025",
    title: "Full-Stack & AI in Production",
    summary:
      "Shipped two full-stack applications — an Angular/Node.js e-commerce platform and a Python/Flask AI chatbot — and won Second Prize at a Data Science Competition.",
    milestones: [
      { label: "Built the Vegetable E-commerce Website (Jan 2025 – Apr 2025)" },
      { label: "Built the AI Chatbot Website (Mar 2025 – May 2025)" },
      { label: "Won Second Prize at the Data Science Competition, Faculty of Information Technology" },
      { label: "Expanded knowledge in Machine Learning and AI" },
    ],
    technologies: [
      "angular", "nodejs", "express", "mysql", "jwt", "rest-apis", "bootstrap", "typescript",
      "python", "flask", "pinecone", "tailwindcss",
    ],
    projectSlugs: ["vegetable-ecommerce-website", "ai-chatbot-website"],
  },
  {
    year: "2026",
    title: "Graduating & Preparing for Industry",
    summary:
      "Completing the Software Engineering degree, building out this portfolio, and preparing to start a career as a Full Stack Software Engineer.",
    milestones: [
      { label: "Completing the Bachelor of Software Engineering degree" },
      { label: "Built this portfolio to showcase projects and skills" },
      { label: "Preparing for a Full Stack Software Engineer career" },
    ],
    technologies: [],
    projectSlugs: [],
  },
];
