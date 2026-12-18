import heroBackdropAsset from "@/assets/hero-backdrop.webp.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

// All portfolio content lives here. Only facts supplied by Tejal: no invented
// statistics, ratings or links.

export const profile = {
  name: "Tejal Sanjay Mayekar",
  shortName: "Tejal Mayekar",
  initials: "TM",
  headline: "THINK BEYOND CODE. BUILD WHAT MATTERS.",
  intro:
    "I turn complex problems into thoughtful software, intelligent systems and experiences that make a difference.",
  status: "MUMBAI, INDIA · FINAL-YEAR IT ENGINEERING STUDENT",
  email: "mayekart1@gmail.com",
  phone: "+91 9967205148",
  phoneHref: "tel:+919967205148",
  location: "Mumbai, India",
  // Profile photo: upload it in chat, or set this to an image URL. Null shows the monogram.
  photoUrl: null as string | null,
  // Full-width picture behind the first screen. Null falls back to the red glow.
  heroBackdropUrl: "/profile.jpg" as string | null,
  resumeUrl: resumeAsset.url as string | null,
  resumeFileName: "Tejal_Mayekar_Resume.pdf",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
] as const;

export const heroFacts = [
  { value: "8.00", label: "CGPA · B.E. Information Technology" },
  { value: "3", label: "Featured projects" },
  { value: "200+", label: "Students engaged as ambassador" },
  { value: "2nd", label: "Prize · National hackathon 2026" },
] as const;

export const drivers = [
  "Engineering reliable and scalable software.",
  "Exploring algorithms, system design and optimization.",
  "Turning complex problems into practical solutions.",
  "Experimenting with AI and emerging technologies.",
  "Learning continuously through building.",
] as const;

export const education = [
  {
    title: "B.E. Information Technology",
    school: "Vasantdada Patil Pratishthan's College of Engineering & Visual Arts",
    period: "2023–2027",
    result: "CGPA: 8.00",
  },
  {
    title: "Class XII",
    school: "TM Hinduja National Sarvodaya High School and Junior College",
    period: "2023",
    result: "70.67%",
  },
  {
    title: "Class X",
    school: "Loreto Convent School, Mumbai",
    period: "2021",
    result: "87.40%",
  },
] as const;

export type SkillGroupKey = "languages" | "core" | "systems" | "tools" | "databases" | "ai";

export const skillGroups: { key: SkillGroupKey; title: string; skills: string[] }[] = [
  { key: "languages", title: "Programming Languages", skills: ["C++", "C", "Java", "Python", "SQL"] },
  {
    key: "core",
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    key: "systems",
    title: "Compiler & Systems",
    skills: ["Compiler Design Fundamentals", "LLVM", "CMake", "Code Optimization"],
  },
  {
    key: "tools",
    title: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "Linux/Unix", "REST APIs"],
  },
  { key: "databases", title: "Databases", skills: ["MySQL", "Oracle", "MongoDB", "Firebase"] },
  {
    key: "ai",
    title: "AI & Data",
    skills: [
      "Machine Learning Fundamentals",
      "OpenCV",
      "Computer Vision",
      "Data Processing",
      "Power BI",
    ],
  },
];

export const experience: {
  role: string;
  company: string;
  period: string | null;
  points: string[];
}[] = [
  {
    role: "Software Development Intern",
    company: "Rashtriya Chemicals and Fertilizers Ltd. (RCF)",
    period: "December 2025 – December 2026",
    points: [
      "Engineered a web-based reimbursement management system using Java, REST APIs, and Oracle Database.",
      "Executed functional testing, data validation, and error analysis to strengthen application reliability.",
      "Analyzed database workflows and built backend logic for structured data processing.",
    ],
  },
  {
    role: "Google Student Ambassador 2026",
    company: "Google",
    period: "2025",
    points: [
      "Represented Google's technology ecosystem on campus.",
      "Led AI and cloud awareness initiatives engaging 200+ students.",
      "Collaborated with fellow ambassadors on software engineering best practices and emerging AI/ML tools.",
      "Organized and delivered technical sessions and bootcamps.",
    ],
  },
  {
    role: "Data Analytics with Cloud Computing & AI Training",
    company: "Godrej Infotech",
    period: null,
    points: [
      "Completed hands-on training across Data Analytics, Cloud Computing, AI, Power BI, SQL, and Data Visualization.",
      "Cleaned, analyzed, and interpreted structured datasets to uncover actionable patterns.",
      "Built interactive dashboards and reports to communicate analytical findings clearly.",
    ],
  },
];

export type ProjectVisual = "crowd" | "vision" | "revenue";

export const projects: {
  number: string;
  title: string;
  subtitle: string | null;
  summary: string;
  stack: string[];
  points: string[];
  visual: ProjectVisual;
  // Add the repository link here once it is public. Null hides the GitHub button.
  githubUrl: string | null;
}[] = [
  {
    number: "01",
    title: "CrowdFlow AI",
    subtitle: "Intelligence for smarter stadium experiences.",
    summary:
      "An AI-powered stadium platform designed to support crowd monitoring, queue management and navigation through intelligent workflows.",
    stack: ["React", "Gemini", "Firebase"],
    points: [
      "Developed an AI-powered platform incorporating crowd monitoring, queue management, and navigation workflows.",
      "Integrated AI capabilities and backend services to support context-aware interactions.",
      "Built administrative analytics interfaces for monitoring operational information.",
    ],
    visual: "crowd",
    githubUrl: null,
  },
  {
    number: "02",
    title: "Real-Time Image Processing Engine",
    subtitle: "Turning visual data into actionable intelligence.",
    summary:
      "A computer vision pipeline built with OpenCV for image acquisition, filtering, edge detection and object tracking.",
    stack: ["C++", "OpenCV", "Linux"],
    points: [
      "Developed an image processing pipeline using OpenCV for image acquisition and processing.",
      "Implemented image filtering, edge detection, and object tracking techniques.",
      "Evaluated processing performance through frame-rate measurements, execution latency, and resource utilization.",
    ],
    visual: "vision",
    githubUrl: null,
  },
  {
    number: "03",
    title: "Razorpay Revenue Rescue",
    subtitle: "Finding hidden opportunities in financial data.",
    summary:
      "A financial analytics platform designed to identify potential revenue losses and payment-related issues.",
    stack: ["React", "TypeScript", "Java/Spring Boot", "PostgreSQL", "AI Agents"],
    points: [
      "Developed a financial analytics platform to identify potential revenue losses and payment-related issues.",
      "Implemented transaction analysis and risk-scoring workflows to identify anomalies and unsuccessful payment patterns.",
      "Designed backend APIs and analytics dashboards to support financial insights and decision-making.",
    ],
    visual: "revenue",
    githubUrl: null,
  },
];

export type AchievementIcon = "trophy" | "certificate" | "shield" | "scroll";

export const achievements: {
  icon: AchievementIcon;
  title: string;
  detail: string;
  items: string[];
}[] = [
  {
    icon: "trophy",
    title: "Second Prize",
    detail: "24-Hour National Hackathon (Healthcare Domain), 2026",
    items: [],
  },
  {
    icon: "certificate",
    title: "NPTEL Certifications",
    detail: "National Programme on Technology Enhanced Learning",
    items: ["Python for Data Science", "DBMS", "Data Mining"],
  },
  {
    icon: "shield",
    title: "Google Cybersecurity Certificate",
    detail: "Google",
    items: [],
  },
  {
    icon: "scroll",
    title: "Spoken Tutorial Certifications",
    detail: "IIT Bombay",
    items: ["Java", "Python", "LaTeX", "PHP", "Power BI", "MySQL"],
  },
];

export type PlatformKey = "github" | "linkedin" | "leetcode" | "codeforces" | "codechef";

export const codingProfiles: {
  key: PlatformKey;
  platform: string;
  handle: string;
  description: string;
  url: string;
}[] = [
  {
    key: "github",
    platform: "GitHub",
    handle: "Tejal1211",
    description: "Source code, projects and experiments.",
    url: "https://github.com/Tejal1211",
  },
  {
    key: "linkedin",
    platform: "LinkedIn",
    handle: "tejal-mayekar-s1205p",
    description: "Professional profile, experience and updates.",
    url: "https://linkedin.com/in/tejal-mayekar-s1205p",
  },
  {
    key: "leetcode",
    platform: "LeetCode",
    handle: "Tejal1211",
    description: "Data structures and algorithms practice.",
    url: "https://leetcode.com/Tejal1211/",
  },
  {
    key: "codeforces",
    platform: "Codeforces",
    handle: "Tejal1211",
    description: "Competitive programming contests.",
    url: "https://codeforces.com/profile/Tejal1211",
  },
  {
    key: "codechef",
    platform: "CodeChef",
    handle: "tejal1211",
    description: "Problem solving and coding challenges.",
    url: "https://www.codechef.com/users/tejal1211",
  },
];
