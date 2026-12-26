export const profile = {
  name: "Adil Bains",
  email: "adilbains.work@gmail.com",
  github: "https://github.com/ADIBAINS",
  x: "https://x.com/bainstwt",
  linkedin: "https://www.linkedin.com/in/adibains/",
  resume: "/assets/adil-bains-resume.pdf",
  avatar: "/assets/mobius-avatar.webp",
  skills: ["go", "python", "typescript", "docker", "kubernetes", "aws", "postgres"],
};

export type ProfileEntry = {
  name: string;
  subtitle: string;
  meta: string;
  tagline?: string;
  liveUrl?: string;
  githubUrl?: string;
  logo: string;
};

export const experience: ProfileEntry[] = [
  {
    name: "AceCloud",
    logo: "/assets/acecloud-rtds.png",
    subtitle: "Cloud DevOps Engineer Intern · Platform Engineering",
    tagline: "Seeing the cloud from the server side.",
    meta: "Jan 2027 – Present",
  },
];

export const projects: ProfileEntry[] = [
  {
    name: "Uzip",
    logo: "/assets/projects/uzip.png",
    githubUrl: profile.github + "/Uzip",
    subtitle: "URL shortener",
    tagline: "A short link with a long memory for clicks.",
    meta: "Go · Redis · Kafka",
  },
  {
    name: "TaskQueue",
    logo: "/assets/projects/taskqueue.svg",
    githubUrl: profile.github + "/TaskQueue",
    subtitle: "Distributed priority job queue",
    tagline: "If a worker crashes, the job gets a second chance.",
    meta: "TypeScript · Kafka",
  },
  {
    name: "CampusMatch",
    logo: "/assets/projects/campusmatch.svg",
    githubUrl: profile.github + "/campusmatch",
    subtitle: "Tech job search",
    liveUrl: "https://campusmatch.adibains.me/",
    tagline: "Compare internships without drowning in browser tabs.",
    meta: "Python · FastAPI",
  },
  {
    name: "Garuda",
    logo: "/assets/projects/garuda.svg",
    githubUrl: profile.github + "/garuda",
    subtitle: "Aircraft engine digital twin",
    tagline: "Catch engine trouble without leaving the ground.",
    meta: "Python · WebSockets",
  },
];

export const education: ProfileEntry[] = [
  {
    name: "MSIT, Delhi",
    logo: "/assets/msit-crest.webp",
    subtitle: "B.Tech CSE · 9.1 CGPA",
    meta: "2024 – 2028",
  },
];
