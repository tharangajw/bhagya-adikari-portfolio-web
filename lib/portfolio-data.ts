export type CareerFocus = {
  role: string;
  tier: "Primary Focus" | "Technical Foundation" | "Operational Readiness";
  summary: string;
};

export type SkillItem = {
  name: string;
  context: "Professional" | "Academic" | "Learning";
};

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  items: SkillItem[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  domain: string;
  overview: string;
  contributions: string[];
  focusTags: string[];
};

export type ProjectItem = {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  problemStatement: string;
  solutionOverview: string;
  keyFeatures: string[];
  contributions: string[];
  technologies: string[];
  disclaimer?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
};

export type EducationItem = {
  institution: string;
  qualification: string;
  status: string;
};

export type CertificationItem = {
  title: string;
  provider: string;
};

export const PROFILE = {
  name: "Bhagya Adikari",
  shortName: "Bhagya Adikari",
  location: "Mirigama, Sri Lanka",
  email: "kumarini.adikari@gmail.com",
  phoneDisplay: "+94 710635067",
  phoneHref: "tel:+94710635067",
  currentRole: "Undergraduate Trainee Software Engineer – IFS",
  previousRole: "Intern Software Engineer – Sri Lankan Airlines",
  educationSummary:
    "BSc (Hons) in Information Technology, specializing in Software Engineering – SLIIT, Final Year",
  centralMessage:
    "Understanding Business. Analyzing Challenges. Building Technology Solutions.",
  heroHeadline: "Turning Business Challenges Into Practical Technology Solutions.",
  heroIntro:
    "I'm Bhagya Adikari, a Software Engineering undergraduate with hands-on experience in ERP systems, business process analysis, and enterprise software development. I enjoy understanding how businesses work, identifying opportunities for improvement, and translating requirements into reliable technology solutions.",
  heroSupporting:
    "Currently contributing to enterprise ERP workflows in IFS Cloud across procurement and order management—bridging business requirements analysis, PL/SQL business logic, UAT validation, and production support.",
  cvPath: "/Bhagya-Adikari-CV.pdf",
  cvFilename: "Bhagya-Adikari-CV.pdf",
  // Configure actual profile URLs when ready. Left empty intentionally to avoid invented links.
  linkedinUrl: "",
  githubUrl: "",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const;

export const CAREER_FOCUSES: CareerFocus[] = [
  {
    role: "Business Analyst / Associate Business Analyst",
    tier: "Primary Focus",
    summary:
      "Requirements gathering, gap analysis, process mapping, stakeholder alignment, and UAT coordination.",
  },
  {
    role: "ERP Functional Consultant / Associate ERP Consultant",
    tier: "Primary Focus",
    summary:
      "Hands-on IFS Cloud experience in procurement and order management workflows, functional customization, and validation.",
  },
  {
    role: "Software Engineer / Associate Software Engineer",
    tier: "Technical Foundation",
    summary:
      "Full-stack and enterprise engineering across PL/SQL, C#, ASP.NET, Java, Spring Boot, React, and Node.js.",
  },
  {
    role: "Customer / Technical / Application Support",
    tier: "Operational Readiness",
    summary:
      "Grounded in production system monitoring, replication and functional issue resolution, documentation, and stakeholder communication.",
  },
];

export const ABOUT_PARAGRAPHS = [
  "My work sits at the intersection of business operations and software engineering. Rather than treating technology as isolated code, I start by understanding how a business process operates, where friction or gaps occur, and what stakeholders actually need from a system.",
  "At IFS, as an Undergraduate Trainee Software Engineer, I work directly with enterprise ERP workflows in procurement and order management—analyzing business requirements, implementing PL/SQL business logic and projection models, supporting User Acceptance Testing (UAT), and resolving production replication and functional issues.",
  "Previously, as an Intern Software Engineer at Sri Lankan Airlines, I gained practical experience in enterprise web application maintenance with C# and ASP.NET alongside structured technical documentation, API documentation, and user manuals.",
  "Combined with my final-year Software Engineering degree at SLIIT and formal training in HRM and Business Intelligence, this foundation enables me to communicate clearly with both business stakeholders and engineering teams to deliver practical, reliable solutions.",
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "business-analysis",
    index: "01",
    title: "Business Analysis",
    subtitle: "Requirements, Process & Delivery",
    summary:
      "Translating operational needs into clear specifications, structured workflows, and validated releases.",
    items: [
      { name: "Requirements Gathering", context: "Professional" },
      { name: "Gap Analysis", context: "Professional" },
      { name: "Process Mapping", context: "Professional" },
      { name: "Stakeholder Management", context: "Professional" },
      { name: "Documentation", context: "Professional" },
      { name: "Agile / Scrum", context: "Professional" },
      { name: "Jira", context: "Professional" },
      { name: "UAT Support", context: "Professional" },
    ],
  },
  {
    id: "erp-enterprise",
    index: "02",
    title: "ERP & Enterprise Systems",
    subtitle: "IFS Cloud & Core Operations",
    summary:
      "Hands-on enterprise ERP customization, business logic implementation, and production stability.",
    items: [
      { name: "IFS Cloud", context: "Professional" },
      { name: "Procurement & Order Management", context: "Professional" },
      { name: "Functional Customization", context: "Professional" },
      { name: "Business Logic", context: "Professional" },
      { name: "Workflow Processes", context: "Professional" },
      { name: "Production Issue Resolution", context: "Professional" },
    ],
  },
  {
    id: "software-engineering",
    index: "03",
    title: "Software Engineering",
    subtitle: "Enterprise & Full-Stack Systems",
    summary:
      "Strong technical foundation spanning enterprise backends, full-stack web applications, and distributed systems.",
    items: [
      { name: "Oracle SQL / PL-SQL", context: "Professional" },
      { name: "C#", context: "Professional" },
      { name: "ASP.NET", context: "Professional" },
      { name: "Java", context: "Academic" },
      { name: "Spring Boot", context: "Academic" },
      { name: "React", context: "Academic" },
      { name: "Node.js", context: "Academic" },
      { name: "Express.js", context: "Academic" },
      { name: "MongoDB", context: "Academic" },
      { name: "MySQL", context: "Academic" },
      { name: "Microservices Architecture", context: "Academic" },
      { name: "Docker", context: "Learning" },
      { name: "Kubernetes", context: "Learning" },
    ],
  },
  {
    id: "data-bi",
    index: "04",
    title: "Data & Business Intelligence",
    subtitle: "Analysis & Decision Support",
    summary:
      "Applying analytical thinking, data validation, and structured reporting to support process improvement.",
    items: [
      { name: "Business Intelligence", context: "Learning" },
      { name: "Data Validation", context: "Professional" },
      { name: "Analytical Thinking", context: "Professional" },
      { name: "Process Improvement", context: "Professional" },
      { name: "Business Intelligence Analyst Course", context: "Learning" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ifs",
    company: "IFS",
    role: "Undergraduate Trainee Software Engineer",
    period: "July 2025 – Present",
    current: true,
    domain: "Enterprise ERP · IFS Cloud (Procurement & Order Management)",
    overview:
      "Connecting business requirements with technical ERP implementation across analysis, customization, UAT validation, release delivery, and production support.",
    contributions: [
      "Analyzing business requirements and customizing ERP functionality in procurement and order management.",
      "Implementing PL/SQL business logic and projection models aligned with enterprise workflow rules.",
      "Supporting User Acceptance Testing (UAT), data and functional validation, and release deployment.",
      "Monitoring production systems and resolving replication and functional issues.",
      "Collaborating across business and technical teams to deliver features from requirement analysis through release.",
      "Participating in code reviews and technical discussions to maintain solution quality.",
    ],
    focusTags: [
      "IFS Cloud",
      "Procurement & Order Management",
      "PL/SQL",
      "Projection Models",
      "UAT & Validation",
      "Production Support",
    ],
  },
  {
    id: "srilankan-airlines",
    company: "Sri Lankan Airlines",
    role: "Intern Software Engineer",
    period: "February 2025 – July 2025",
    current: false,
    domain: "Enterprise Web Applications & Technical Documentation",
    overview:
      "Supported internal web application development, maintenance, and structured engineering documentation within an enterprise aviation environment.",
    contributions: [
      "Assisted with web application development and maintenance using C# and ASP.NET.",
      "Supported technical documentation, user manuals, API documentation, and project reports.",
      "Gained practical experience with version control systems in a collaborative team workflow.",
      "Worked under the guidance of senior developers to deliver and maintain reliable application features.",
    ],
    focusTags: [
      "C#",
      "ASP.NET",
      "API Documentation",
      "User Manuals",
      "Version Control",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "health-monitoring",
    index: "01",
    category: "Distributed Systems & Architecture",
    title: "AI-Based Microservices Remote Health Monitoring Application",
    subtitle:
      "Decentralized nine-service healthcare platform with service discovery, API gateway routing, and AI-assisted symptom analysis.",
    image: "/images/project-health.jpg",
    problemStatement:
      "Remote healthcare workflows require coordinating patient onboarding, doctor availability, appointments, consultations, and billing without creating a fragile monolithic bottleneck.",
    solutionOverview:
      "Designed and built as a decentralized architecture comprising nine independent microservices orchestrated through Spring Cloud Gateway and Eureka Service Discovery, paired with a React and Tailwind CSS frontend and containerized deployment.",
    keyFeatures: [
      "Nine decentralized services coordinated via Spring Cloud Gateway and Eureka Server",
      "Dedicated doctor, appointment scheduling, and payment processing modules",
      "AI-powered symptom analysis using the Google Gemini API to assist initial triage",
      "Virtual consultation capabilities with role-based access control (RBAC)",
      "Automated billing and notification workflows",
      "Containerized deployment using Docker Compose and Kubernetes",
    ],
    contributions: [
      "Architected and implemented Spring Boot 3 microservices with MySQL persistence and inter-service routing",
      "Configured service discovery (Eureka Server) and centralized API Gateway routing with RBAC",
      "Integrated Google Gemini API for structured symptom-analysis support and connected React UI flows",
    ],
    technologies: [
      "Spring Boot 3",
      "Spring Cloud",
      "Maven",
      "React",
      "Tailwind CSS",
      "MySQL",
      "Google Gemini API",
      "Docker Compose",
      "Kubernetes",
      "Eureka Server",
      "Spring Cloud Gateway",
    ],
    disclaimer:
      "Note: The AI symptom analysis module is designed as an informational triage aid and does not provide definitive medical diagnoses.",
  },
  {
    id: "eco-waste-manager",
    index: "02",
    category: "Business Process & Operations",
    title: "Eco-Waste Manager",
    subtitle:
      "Stakeholder-connected waste management platform streamlining bin identification, collection workflows, special pickups, and billing.",
    image: "/images/project-ecowaste.jpg",
    problemStatement:
      "Municipal and residential waste operations often suffer from fragmented communication between residents, collection crews, and billing administrators—leading to missed pickups and inefficient routes.",
    solutionOverview:
      "A business-process-oriented full-stack application that connects residents, collection operations, and billing teams around structured waste tracking and RFID-enabled bin identification.",
    keyFeatures: [
      "Resident waste tracking and RFID-enabled bin identification",
      "End-to-end waste collection workflow management",
      "Special pickup request and scheduling management",
      "Route optimization support for collection operations",
      "Accounts, billing management, and automated email notifications via Nodemailer",
    ],
    contributions: [
      "Mapped operational stakeholder workflows across residents, collection teams, and administrative accounts",
      "Built full-stack modules using MongoDB, Express.js, React, and Node.js",
      "Implemented notification and billing workflow integration with Nodemailer",
    ],
    technologies: [
      "MongoDB",
      "Node.js",
      "Express.js",
      "React",
      "Nodemailer",
      "GitHub",
    ],
  },
  {
    id: "flux-energy-audit",
    index: "03",
    category: "Sustainability & Business Intelligence",
    title: "Flux Energy Audit | AI-Powered Sustainability Platform",
    subtitle:
      "Data-driven energy audit and sustainability platform integrating environmental APIs, carbon tracking, and AI spending insights.",
    image: "/images/project-flux.jpg",
    problemStatement:
      "Organizations and property managers lack accessible, unified visibility into how weather patterns, solar potential, and energy consumption translate into financial and carbon impact.",
    solutionOverview:
      "A data-driven sustainability and business intelligence platform combining real-world environmental APIs (OpenWeather, NREL, Climatiq) with Google Gemini AI to turn raw energy data into actionable audit insights.",
    keyFeatures: [
      "Weather-aware energy audits powered by OpenWeather data",
      "Solar potential estimation using NREL integration",
      "Carbon footprint tracking via Climatiq environmental calculations",
      "Automated billing and AI-driven spending insights via Google Gemini AI",
      "Full-stack automated testing with Jest, Supertest, and Artillery.io",
      "Designed for cloud-native deployment",
    ],
    contributions: [
      "Integrated external environmental and energy APIs into a unified Node.js/Express backend",
      "Built analytical dashboards and audit workflows in React backed by MongoDB",
      "Contributed to API and load validation using Jest, Supertest, and Artillery.io",
    ],
    technologies: [
      "MongoDB",
      "Node.js",
      "Express.js",
      "React",
      "Google Gemini AI",
      "OpenWeather",
      "NREL",
      "Climatiq",
      "Jest",
      "Supertest",
      "Artillery.io",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    qualification:
      "BSc (Hons) in Information Technology, specializing in Software Engineering",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    status: "Final Year",
  },
  {
    qualification: "Advanced Certification in HRM (ACHRM)",
    institution: "Chartered Institute of Personnel Management Sri Lanka",
    status: "Completed",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AI/ML Engineer — Stage 1 and 2",
    provider: "SLIIT",
  },
  {
    title: "Learn DevOps: Docker, Kubernetes, Terraform and Azure DevOps",
    provider: "Udemy",
  },
  {
    title: "The Business Intelligence Analyst Course 2026",
    provider: "Udemy",
  },
];
