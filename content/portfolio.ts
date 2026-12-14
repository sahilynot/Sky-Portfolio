export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  outcome: string;
  stack: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Sahil Kumar",
  email: "sahilynot@gmail.com",
  github: "https://github.com/sahilynot",
  linkedin: "https://www.linkedin.com/in/sahilynot",
};

export const portrait = {
  src: "/images/sahil-seated.webp",
  alt: "Sahil Kumar sitting in a black office chair, holding a chain",
  width: 1146,
  height: 1372,
};

export const projects: readonly Project[] = [
  {
    id: "annmitra",
    name: "AnnMitra",
    category: "Geo-location PWA",
    color: "yellow",
    description: "A geo-location PWA that connects campus canteens with nearby NGOs so surplus food gets redistributed instead of binned. Real-time map, push notifications, 100+ students using it.",
    outcome: "Surplus canteen food routed to nearby NGOs, with 100+ students on it.",
    stack: ["Next.js", "Supabase", "Leaflet"],
    image: { src: "/images/projects/annmitra.jpg", alt: "The AnnMitra landing page: Reduce Food Waste, Feed Your Community", width: 1200, height: 800 },
    links: [
      { label: "Source", href: "https://github.com/sahilynot/AnnMitra" },
    ],
  },
  {
    id: "hireloom",
    name: "HireLoom",
    category: "Applied AI",
    color: "blue",
    description: "An AI interview assistant that reads a candidate's resume and writes interview questions that follow what they actually wrote, with evaluation analytics on top.",
    outcome: "Interview questions written from the candidate's own resume, with evaluation analytics.",
    stack: ["Next.js", "React", "Gemini API"],
    image: { src: "/images/projects/hireloom.jpg", alt: "The HireLoom landing page: Precision Tools for Modern Hiring", width: 1200, height: 800 },
    links: [
      { label: "Source", href: "https://github.com/sahilynot/HireLoom" },
    ],
  },
  {
    id: "zoomout",
    name: "Zoom Out",
    category: "Video conferencing",
    color: "accent",
    description: "A video conferencing app built with Next.js and TypeScript: instant and scheduled meetings, personal rooms, screen sharing, recording and participant controls, with Clerk authentication and Stream for the real-time video.",
    outcome: "Instant and scheduled meetings, screen sharing, recording and participant controls.",
    stack: ["Next.js", "TypeScript", "Stream"],
    image: { src: "/images/projects/zoomout.jpg", alt: "The Zoom Out home screen with its sidebar and four action cards: New Meeting, Join Meeting, Schedule Meeting and View Recordings", width: 1240, height: 800 },
    links: [
      { label: "Source", href: "https://github.com/sahilynot/Zoom-Out" },
    ],
  },
];

export const experience = [
  {
    period: "May 2026 – Sep 2026",
    title: "Full Stack Developer Intern",
    place: "Jabsz Studios",
    location: "Remote",
    detail: "Ed-Tech platform, payments, verifiable certificates",
    skills: ["React", "Supabase", "Razorpay"],
  },
  {
    period: "Apr 2025 – Jun 2025",
    title: "Full Stack Developer Intern",
    place: "VEGAH",
    location: "Remote",
    detail: "AntsQ migration to React, AI writing tools",
    skills: ["React", "PostgreSQL", "AI"],
  },
  {
    period: "2023 – 2027",
    title: "B.Tech in Computer Science and Engineering (AI & ML)",
    place: "Heritage Institute of Technology, Kolkata",
    detail: "CGPA 8.5",
    skills: ["Python", "TypeScript"],
  },
] as const;
