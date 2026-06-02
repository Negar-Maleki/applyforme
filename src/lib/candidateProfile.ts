// Mock candidate profile derived from the enhancv web developer CV example
// In Phase 2 this will be extracted from an uploaded CV via AI

import type { CandidateProfile } from "@/types";

export const MOCK_CANDIDATE: CandidateProfile = {
  id: "negar-001",
  name: "Negar Skandari",
  title: "Frontend Developer",
  email: "negar@example.com",
  location: "Remote",
  summary:
    "Frontend Developer with 1.5 years of experience building responsive React and Next.js applications. Comfortable with REST API integration, TypeScript, and modern CSS frameworks. Passionate about clean UI and performance.",
  skills: [
    "React.js", "Next.js", "JavaScript", "TypeScript",
    "HTML5", "CSS3", "Tailwind CSS", "REST APIs",
    "Git", "Responsive Design", "Context API",
  ],
  experience: [
    {
      company: "TechStartup Co.",
      role: "Frontend Developer",
      duration: "Jan 2023 – Present",
      years: 1.5,
      highlights: [
        "Built and maintained React/Next.js web applications for 3 client projects",
        "Integrated RESTful APIs and third-party services into frontend applications",
        "Implemented responsive layouts using Tailwind CSS and CSS Grid",
        "Collaborated with designers using Figma to deliver pixel-perfect UIs",
        "Used Git and GitHub for version control and code reviews",
      ],
    },
    {
      company: "Freelance",
      role: "Frontend Developer",
      duration: "Jun 2022 – Dec 2022",
      years: 0.5,
      highlights: [
        "Developed landing pages and portfolio sites using HTML, CSS, and JavaScript",
        "Delivered 5+ client projects with responsive design",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. Computer Science",
      institution: "University of Tehran",
      year: 2022,
    },
  ],
  projects: [
    "E-commerce product page with React and Context API for cart state management",
    "Portfolio site built with Next.js and deployed on Vercel",
    "Weather dashboard consuming a public REST API with TypeScript",
  ],
  languages: ["English (Professional)", "Persian (Native)"],
};
