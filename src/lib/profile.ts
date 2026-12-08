export const resumePdfPath =
  "/resume/Ujjwal%20Adhikari%20Resume%202026.pdf?v=2";

export const profile = {
  name: "Ujjwal Adhikari",
  role: "Lead Software Engineer",
  email: "ujj.code@gmail.com",
  phone: "(701) 639-3862",
  phoneHref: "tel:+17016393862",
  linkedin: "https://www.linkedin.com/in/ujjwal-adhikari/",
  github: "https://github.com/ZayeUS",
  summary:
    "I rebuild production software and ship AI products, Next.js platforms, secure API bridges, and realtime connections.",
  locations: "Fargo, ND · White Lake, MI · Harrisburg, PA",
} as const;

export const experience = [
  {
    title: "Lead Software Engineer",
    org: "Halcyon Trader Funding",
    location: "White Lake, MI",
    dates: "July 2025 – Nov 2026",
    points: [
      "Redesigned a PHP product into Next.js, covering front-end and back-end, then added CAPTCHA and Cloudflare and tightened image delivery so the hosted site stays fast.",
      "Built secure bridges between broker APIs and the software, with attention to security at rest and in transit.",
      "Integrated realtime WebSocket connections with minimal latency for end users.",
    ],
  },
  {
    title: "CTO / Cofounder",
    org: "Kirkwall",
    location: "Fargo, ND",
    dates: "Mar 2023 – July 2025",
    points: [
      "Cofounded and served as CTO of a venture-funded startup in sensor diagnostics.",
      "Built the product end to end: interface, backend infrastructure, hosting, and server-side Microsoft Azure Functions.",
      "Subcontracted with the University of North Dakota on Department of Defense and Department of Energy work for energy grid security.",
    ],
  },
  {
    title: "Program Coordinator",
    org: "Grand Farm",
    location: "Fargo, ND",
    dates: "July 2023 – Sep 2024",
    points: [
      "Partnered with North Dakota government entities on a project to bring autonomous highway mowers into the state.",
      "Scouted ag-tech startups from across the US to bring them into North Dakota.",
      "Worked with startups and venture capital to support founders and the North Dakota startup ecosystem.",
    ],
  },
] as const;

export const projects = [
  {
    name: "Obvia",
    date: "July 2025",
    stack: ["JavaScript", "PostgreSQL", "AI"],
    points: [
      "Launched web application that ingests PDF manuals and builds an AI chat agent with RAG, answering directly and only from that source material.",
      "Customers create an agent in the product and embed it with an HTML snippet. The agent records conversations and returns feedback so their support gets better.",
    ],
  },
  {
    name: "Tavu",
    date: "Oct 2025",
    stack: ["JavaScript", "PostgreSQL", "AI"],
    points: [
      "Messenger where people write in their own language and read the other side in theirs. Messages are translated automatically.",
      "Uses the OpenAI API and prompt engineering to take one language in and return another with a high level of accuracy.",
    ],
  },
] as const;

export const skills = [
  {
    label: "Languages",
    items: ["Apex (Salesforce)", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Technologies",
    items: [
      "Docker",
      "Git",
      "Node.js",
      "React.js",
      "REST APIs",
      "Express",
      "Next.js",
      "Scrum",
    ],
  },
  {
    label: "Tools",
    items: [
      "Microsoft Functions",
      "Salesforce",
      "Jira",
      "GitHub Copilot",
      "OpenAI API",
      "Gemini API",
      "Higgsfield",
      "Cursor",
      "Google Analytics",
    ],
  },
] as const;

export const education = {
  school: "Emerging Digital Academy",
  date: "Aug 2022",
  program: "Full Stack Software Development Bootcamp",
  courses: [
    "JavaScript",
    "PostgreSQL",
    "Python",
    "Files & Databases",
    "Object-Oriented Programming",
  ],
} as const;

export const nav = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;
