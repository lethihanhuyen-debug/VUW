import { Achievement, EducationEntry, SiteInfo, SocialLink } from "@/types";

export const siteInfo: SiteInfo = {
  name: "Le Van Vu",
  role: "Full Stack Software Engineer",
  tagline: "Software Engineering graduate building full-stack web applications end to end.",
  summary:
    "Software Engineering graduate from Nguyen Tat Thanh University with hands-on experience building full-stack web applications using Angular, Node.js, Python Flask, and MySQL. Strong foundation in Object-Oriented Programming, RESTful APIs, database design, and the software development lifecycle. Seeking a Fresher Software Developer position to contribute to enterprise software projects.",
  location: "Q12, Ho Chi Minh City, Vietnam",
  email: "vule11092004@gmail.com",
  phone: "0867411529",
  github: "https://github.com/LeVanVu1",
  githubUsername: "LeVanVu1",
  resumeUrl: "/LeVanVu_CV.pdf",
  availability: "Open to Fresher Software Developer roles",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteInfo.github, icon: "github" },
  { label: "Email", href: `mailto:${siteInfo.email}`, icon: "mail" },
  { label: "Phone", href: `tel:${siteInfo.phone.replace(/\s+/g, "")}`, icon: "phone" },
];

export const education: EducationEntry[] = [
  {
    school: "Nguyen Tat Thanh University",
    degree: "Bachelor of Software Engineering",
    location: "Ho Chi Minh City, Vietnam",
    startYear: "2022",
    endYear: "2026",
    gpa: "3.17 / 4.00",
    coursework: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Database Systems",
      "Software Engineering",
      "Web Development",
      "Software Testing",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    title: "Second Prize",
    issuer: "Data Science Competition",
    organization: "Faculty of Information Technology, Nguyen Tat Thanh University",
    year: "2025",
    description:
      "Awarded Second Prize at the Faculty of Information Technology's Data Science Competition.",
  },
];
