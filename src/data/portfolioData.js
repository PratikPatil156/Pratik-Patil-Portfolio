// portfolioData.js - Pratik Patil's Structured Resume & Portfolio Data

export const personalInfo = {
  name: "PRATIK",
  fullName: "Pratik Patil",
  titlePrimary: "Software",
  titleSecondary: "Developer",
  subtitle: "& AI Engineer",
  email: "pratikarjunpatil2863@gmail.com",
  phone: "+91 8767182863",
  phoneRaw: "+918767182863",
  location: "Hubli, Karnataka / Maharashtra, India",
  statusBadge: "AVAILABLE FOR COLLABORATIONS",
  summary:
    "AI Developer & Python Full Stack Engineer with 11 months of internship experience in React.js, FastAPI, MySQL, RAG pipelines, and LangGraph multi-agent workflows.",
  socials: {
    github: "https://github.com/PratikPatil156",
    email: "pratikarjunpatil2863@gmail.com",
    linkedin: "https://linkedin.com",
  },
  navLinks: [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "SERVICES", href: "#services" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
  ],
};

export const experience = [
  {
    role: "Junior Software Intern",
    company: "Star Softech",
    period: "Sep 2025 – Jul 2026",
    location: "Hubli, Karnataka, India",
    projects: [
      { name: "Aanchal Jewellery", url: "https://aanchaljewellery.com/" },
      { name: "Champion XI" },
      { name: "Salana Pay" },
    ],
    points: [
      {
        prefix: "Engineered the ",
        highlightText: "Aanchal Jewellery",
        linkPrefix: " (",
        linkText: "aanchaljewellery.com",
        url: "https://aanchaljewellery.com/",
        suffix: ") web platform end-to-end, delivering production storefront features, responsive UIs, and backend integration.",
      },
      "Contributed to production client applications including Champion XI and Salana Pay, implementing modern frontend interfaces and interactive user workflows.",
      "Developed 10+ responsive and reusable UI components using React.js, JavaScript, HTML5, and Tailwind CSS.",
      "Developed and integrated REST APIs using FastAPI for frontend-backend communication and managed data using MySQL.",
      "Conducted cross-build testing to identify bugs, optimize performance, and collaborate seamlessly via Git.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "D.Y. Patil Agriculture & Technical University, Kolhapur",
    period: "2026",
    location: "Kolhapur, Maharashtra, India",
    points: [
      "Specializing in Computer Science & Engineering, Generative AI, and modern full-stack web technologies.",
      "Academic performance: Cumulative Grade Point Average (CGPA) of 7.8 / 10.",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC - 12th)",
    institution: "V.N.M. Science College, Sangli",
    period: "2022",
    location: "Sangli, Maharashtra, India",
    points: [
      "Completed Higher Secondary Certificate under Maharashtra State Board.",
      "Academic performance: 63.50%.",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC - 10th)",
    institution: "K.N.P.V. Bhavaninagar, Sangli",
    period: "2020",
    location: "Sangli, Maharashtra, India",
    points: [
      "Completed Secondary School Certificate under Maharashtra State Board.",
      "Academic performance: 75.60%.",
    ],
  },
];

export const certifications = [
  {
    title: "Applied Data Science Program",
    issuer: "Google for Developers & SmartBridge",
    period: "May 2026",
    badge: "Certificate of Completion",
    desc: "Completed comprehensive Data Science program covering data preprocessing, exploratory analysis, analytics workflows, and predictive modeling in Python.",
  },
  {
    title: "Artificial Intelligence Program",
    issuer: "Google for Developers & SmartBridge",
    period: "Mar 2026",
    badge: "Certificate of Completion",
    desc: "Completed comprehensive AI program exploring neural network frameworks, AI fundamentals, machine learning pipelines, and model deployments.",
  },
  {
    title: "Google Skill Badges – Generative AI for Developers",
    issuer: "Google Cloud",
    period: "Mar 2026",
    badge: "Certificate of Completion",
    desc: "Successfully earned 22 skill badges covering Generative AI architectures, foundation model tuning, and Prompt Engineering on Google Cloud.",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    period: "Mar 2026",
    badge: "Certificate of Completion",
    desc: "Completed practical simulation tasks focused on Modern Data Analysis practices, visual dashboards, and Forensic Technology analytics.",
  },
  {
    title: "TATA Cybersecurity Analyst Job Simulation",
    issuer: "TATA Group (Forage)",
    period: "Mar 2026",
    badge: "Certificate of Completion",
    desc: "Completed interactive cybersecurity analyst tasks covering Identity & Access Management (IAM) configurations, system security compliance, and vulnerability assessments.",
  },
  {
    title: "Quantum Data Analytics Job Simulation",
    issuer: "Quantium (Forage)",
    period: "Mar 2026",
    badge: "Certificate of Completion",
    desc: "Completed data analytics simulation involving intensive customer retail analytics, dataset cleaning, data preparation, and actionable visualization insights.",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "IBM",
    period: "Feb 2026",
    badge: "Certificate of Completion",
    desc: "Completed specialized course covering foundational Generative AI concepts, LLM capabilities, prompt tuning, and enterprise use cases.",
  },
];
