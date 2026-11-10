/**
 * All portfolio content lives in this single file.
 * Update your info here — no need to touch the components.
 */

export const profile = {
  name: "Akib Rakib",
  firstName: "Akib",
  lastName: "Rakib",
  role: "Full Stack Developer",
  typingRoles: [
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js Developer",
    "REST API Builder",
  ],
  objective:
    "Passionate Full-Stack Developer skilled in Next.js, Node.js, Express, and MongoDB, with hands-on experience building responsive web applications, secure authentication systems, and RESTful APIs. Adept at problem-solving and clean code practices, seeking an entry-level position to contribute to scalable real-world products.",
  intro:
    "I build modern, responsive web applications using React, Next.js, and TypeScript, while developing scalable backend systems, secure authentication, and RESTful APIs with Node.js, Express.js, and MongoDB.",
  location: "Rajshahi, Bangladesh",
  email: "web.rakib16@gmail.com",
  phone: "+8801753354825",
  avatar: "/avatar.jpg",
  bannerImage: "/assets/Hero-cutout.png",
  resumeUrl: "/assets/Rakib's Resume.pdf.pdf",
};

export const coreSkills = [
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Express.js", icon: "express" },
  { name: "React", icon: "react" },
];

export const socials = {
  github: "https://github.com/webrakib16",
  linkedin: "https://www.linkedin.com/in/webrakib16",
  facebook: "https://www.facebook.com/akib.rakib17",
};

export const contact = {
  status: "Open to Opportunities",
  topics: ["Project", "Collaboration", "Freelance", "Just saying hello"],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  label: "About Me",
  titleLead: "Turning complex design ideas into seamless,",
  titleHighlight: "interactive web experience.",
  tagline: "From Chemistry to Code. Building With Purpose.",
  paragraphs: [
    "I am Akib Rakib, a Chemistry student turned Web Developer, driven by curiosity and a passion for building meaningful digital experiences. My journey began with HTML5 and CSS3, evolving into modern frontend development with React, Next.js, TypeScript, and Tailwind CSS.",
    "Currently, I am expanding my expertise in backend development with Node.js, Express.js, REST APIs, authentication, and databases. I value clean, accessible, and maintainable code, leverage AI to enhance my workflow, and bring adaptability, leadership, and analytical problem-solving to every challenge. I have a competitive programming mindset and a deep passion for automation. Code is poetry. AI is the canvas.",
  ],
};

export const skills = [
  {
    icon: "code",
    category: "Programming Languages",
    items: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    icon: "layout",
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "shadcn/ui",
      "HeroUI",
    ],
  },
  {
    icon: "server",
    category: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "CRUD Operations"],
  },
  {
    icon: "shield",
    category: "Auth & Security",
    items: [
      "Better Auth",
      "Google OAuth",
      "Authentication & Authorization",
      "JWT",
    ],
  },
  {
    icon: "database",
    category: "Database",
    items: ["MongoDB", "MongoDB Atlas"],
  },
  {
    icon: "wrench",
    category: "Tools & Technologies",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    icon: "cloud",
    category: "Deployment & Hosting",
    items: ["Vercel", "Netlify"],
  },
  {
    icon: "users",
    category: "Soft Skills",
    items: [
      "Problem-Solving",
      "Adaptability",
      "Teamwork",
      "Communication",
      "Leadership",
      "Critical Thinking",
    ],
  },
];

export const projects = [
  {
    title: "Unitevia",
    image: "/Unitevia.jpg",
    imagePosition: "object-top",
    subtitle: "Social Development & Community Events Platform",
    description:
      "A community-driven platform to create, discover, join, and manage social development events across multiple categories.",
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
    ],
    liveUrl: "https://unitevia.vercel.app",
    clientUrl: "https://github.com/webrakib16/unitevia",
    serverUrl: "https://github.com/webrakib16/unitevia-server",
  },
  {
    title: "BazarDor",
    image: "/BazarDor.jpg",
    imagePosition: "object-top",
    subtitle: "Market Price Tracking Platform",
    description:
      "A market price tracking platform to explore, compare, and manage everyday products through category-based browsing, smart search, and secure authentication.",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "REST API",
      "React Hot Toast",
    ],
    liveUrl: "https://bazar-dor-h51v.vercel.app/",
    clientUrl: "https://github.com/webrakib16/bazar-dor",
    serverUrl: null,
  },
  {
    title: "FitLog",
    image: "/Fitlog.jpg",
    imagePosition: "object-left-top",
    subtitle: "Workout Library & Planning App",
    description:
      "A workout planning platform to explore exercises, create personalized fitness plans, save favorites, and track daily progress through API integration.",
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "REST API",
      "React Toastify",
      "Daisy UI",
    ],
    liveUrl: "https://b14-a6-next-fitlog.vercel.app",
    clientUrl: "https://github.com/webrakib16/b14-a6-next-fitlog",
    serverUrl: null,
  },
];

export const education = [
  {
    year: "2022 - Present",
    tag: "Current",
    icon: "cap",
    title: "Bachelor's Degree in Chemistry",
    institution: "Rajshahi College",
    badge: "Final-Year Student",
    description:
      "Cultivating rigorous scientific inquiry, analytical problem-solving, and laboratory methodology while self-training into professional software engineering.",
    footer: "Academic Growth",
  },
  {
    year: "2020",
    tag: "Milestone",
    icon: "book",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Dhaka Board",
    badge: "GPA 5.00 / 5.00",
    description:
      "Achieved the highest possible academic distinction with a perfect 5.00 GPA in Science curriculum.",
    footer: "Discipline & Focus",
  },
  {
    year: "2018",
    tag: "Foundation",
    icon: "scroll",
    title: "Secondary School Certificate (SSC)",
    institution: "Rajshahi Board",
    badge: "GPA 5.00 / 5.00",
    description:
      "Completed secondary education with top honors and an exemplary perfect 5.00 GPA.",
    footer: "Strong Foundation",
  },
];

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Intermediate" },
];
