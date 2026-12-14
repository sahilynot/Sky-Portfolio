export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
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
    bullets: [
      "Architected a React and Supabase Ed-Tech platform, implementing role-based access control (RBAC) and Razorpay for seamless payment processing.",
      "Integrated Gemini AI for dynamic testing, automated YouTube course synchronization, and leveraged pdf-lib to generate publicly verifiable certificates.",
    ],
    skills: ["React", "Supabase", "Razorpay"],
  },
  {
    period: "Apr 2025 – Jun 2025",
    title: "Full Stack Developer",
    place: "VegaH LLC",
    bullets: [
      "Spearheaded the UI/UX redesign and migration of the AntsQ platform from a legacy WordPress system to a modern React frontend, improving cross-device responsiveness and boosting overall user engagement by 25% while significantly reducing page load times.",
      "Engineered core functionalities for an AI Chatbot Generator and AI Writer, integrating them seamlessly with a scalable Supabase (PostgreSQL) backend.",
    ],
    skills: ["React", "PostgreSQL", "AI"],
  },
  {
    period: "2023 – 2027",
    title: "B.Tech Computer Science (AI & ML)",
    place: "Heritage Institute of Technology, Kolkata",
    detail: "CGPA 8.5",
    skills: ["Python", "TypeScript"],
  },
] as const;
