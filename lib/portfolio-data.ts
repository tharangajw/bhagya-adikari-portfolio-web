export type CareerFocus = {
  id: string;
  role: string;
  shortLabel: string;
  tier: "Client & Business Advisory" | "Customer & Implementation" | "Agile & Team Delivery";
  summary: string;
  highlights: string[];
};

export type CollaborationPillar = {
  id: string;
  title: string;
  description: string;
  icon: "users" | "bridge" | "compass";
};

export type SkillItem = {
  name: string;
  context: "Professional" | "Academic" | "Learning";
};

export type SkillCategory = {
  id: string;
  index: string;
  filterLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  contextNote: string;
  icon: "users" | "workflow" | "headset" | "code";
  items: SkillItem[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  domain: string;
  peopleHighlight: string;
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
  stakeholderValue: string;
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
  focusTag: string;
  relevanceNote: string;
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
  availabilityBadge: "Open to People-Oriented Tech Roles",
  currentRole: "Undergraduate Trainee Software Engineer – IFS",
  transitionLine:
    "Transitioning from Software Engineering at IFS into client-facing, advisory & delivery roles",
  previousRole: "Intern Software Engineer – Sri Lankan Airlines",
  educationSummary:
    "BSc (Hons) in IT (Software Engineering) – SLIIT · Advanced Certification in HRM (CIPM)",
  centralMessage:
    "Connecting People, Business Processes, and Practical Technology.",
  heroHeadline: "Bridging People, Business Goals, and Practical Technology.",
  heroIntro:
    "I'm Bhagya Adikari — combining hands-on IFS Cloud ERP engineering with stakeholder alignment, business analysis, customer enablement, and agile coordination. I thrive where clear communication, empathy, and technical fluency turn complex workflows into smooth human experiences.",
  heroSupporting:
    "Backed by enterprise ERP delivery at IFS, documentation & engineering at Sri Lankan Airlines, a final-year Software Engineering degree at SLIIT, and an Advanced Certification in HRM (CIPM).",
  cvPath: "/Bhagya-Adikari-CV.pdf",
  cvFilename: "Bhagya-Adikari-CV.pdf",
  linkedinUrl: "https://lk.linkedin.com/in/bhagyaadikari",
  githubUrl: "https://github.com/BhagyaAdikari",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const;

export const HERO_ROLE_PILLS = [
  "Business Analysis",
  "ERP Functional Consulting",
  "Customer Success & Support",
  "Project & Agile Delivery",
] as const;

export const COLLABORATION_PILLARS: CollaborationPillar[] = [
  {
    id: "listen-align",
    title: "Listen First, Then Align",
    description:
      "I start every challenge by speaking with stakeholders, uncovering operational friction, and translating needs into shared clarity.",
    icon: "users",
  },
  {
    id: "bridge-teams",
    title: "Bridge Business & Engineering",
    description:
      "With real IFS Cloud and PL/SQL experience, I translate seamlessly between business goals and technical implementation details.",
    icon: "bridge",
  },
  {
    id: "guide-adoption",
    title: "Guide Adoption & Delivery",
    description:
      "From agile milestones and solution demos to UAT sign-off, user manuals, and calm post-launch support, I stay close to the people using the system.",
    icon: "compass",
  },
];

export const CAREER_FOCUSES: CareerFocus[] = [
  {
    id: "ba-erp",
    role: "Business Analyst & ERP Functional Consultant",
    shortLabel: "BA & ERP Consulting",
    tier: "Client & Business Advisory",
    summary:
      "Partnering with business stakeholders to discover requirements, map processes, run gap analyses, and guide IFS Cloud / ERP functional solutions through UAT.",
    highlights: [
      "Requirements Discovery",
      "Process Mapping",
      "Gap Analysis",
      "IFS Cloud & UAT",
    ],
  },
  {
    id: "customer-success",
    role: "Customer Success, Implementation & Application Support",
    shortLabel: "Customer Success & Support",
    tier: "Customer & Implementation",
    summary:
      "Helping clients adopt enterprise systems smoothly through solution demos, clear user manuals, responsive functional troubleshooting, and proactive communication.",
    highlights: [
      "Solution Demos",
      "User Enablement",
      "Post-Launch Care",
      "Issue Resolution",
    ],
  },
  {
    id: "agile-delivery",
    role: "Project Coordinator, Scrum Master & Agile Delivery",
    shortLabel: "Agile & Project Delivery",
    tier: "Agile & Team Delivery",
    summary:
      "Keeping cross-functional squads and business teams aligned across agile milestones, Jira workflows, release validation, and transparent stakeholder updates.",
    highlights: [
      "Agile Milestones",
      "Cross-Team Alignment",
      "Jira Coordination",
      "Release Readiness",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "people-stakeholders",
    index: "01",
    filterLabel: "People & Stakeholders",
    title: "Stakeholder & People Collaboration",
    subtitle: "Communication, Empathy & Alignment",
    summary:
      "Building trust across business users, clients, and engineering teams through structured conversations, clear walkthroughs, and people-centered thinking.",
    contextNote:
      "Applied daily in cross-functional demos and discussions at IFS, strengthened by CIPM HRM certification.",
    icon: "users",
    items: [
      { name: "Stakeholder Management", context: "Professional" },
      { name: "Cross-Functional Collaboration", context: "Professional" },
      { name: "Solution Demos & Walkthroughs", context: "Professional" },
      { name: "Client Communication", context: "Professional" },
      { name: "User Manuals & Guides", context: "Professional" },
      { name: "Proactive Problem Solving", context: "Professional" },
      { name: "HRM Foundations (ACHRM)", context: "Academic" },
    ],
  },
  {
    id: "business-agile",
    index: "02",
    filterLabel: "Business & Agile",
    title: "Business Analysis & Agile Delivery",
    subtitle: "Discovery, Coordination & Sign-Off",
    summary:
      "Turning ambiguous operational needs into prioritized backlogs, structured workflows, smooth sprints, and confident UAT sign-offs.",
    contextNote:
      "Applied professionally in IFS agile milestones, UAT validation, and end-to-end feature coordination.",
    icon: "workflow",
    items: [
      { name: "Requirements Gathering", context: "Professional" },
      { name: "Gap Analysis", context: "Professional" },
      { name: "Process Mapping", context: "Professional" },
      { name: "Agile / Scrum Delivery", context: "Professional" },
      { name: "Jira Coordination", context: "Professional" },
      { name: "UAT Facilitation", context: "Professional" },
      { name: "Functional Documentation", context: "Professional" },
      { name: "Release Readiness", context: "Professional" },
    ],
  },
  {
    id: "erp-customer",
    index: "03",
    filterLabel: "ERP & Support",
    title: "ERP Consulting & Customer Enablement",
    subtitle: "IFS Cloud, Implementation & Care",
    summary:
      "Guiding enterprise ERP operations across procurement and order management—from functional customization to dependable post-implementation support.",
    contextNote:
      "Applied professionally in live IFS Cloud production, procurement, and order management environments.",
    icon: "headset",
    items: [
      { name: "IFS Cloud", context: "Professional" },
      { name: "Procurement & Order Management", context: "Professional" },
      { name: "Functional Customization", context: "Professional" },
      { name: "Production Issue Resolution", context: "Professional" },
      { name: "Data & Compliance Validation", context: "Professional" },
      { name: "Post-Implementation Support", context: "Professional" },
      { name: "Process Improvement", context: "Professional" },
    ],
  },
  {
    id: "technical-bi",
    index: "04",
    filterLabel: "Technical Edge",
    title: "Technical & Data Foundation",
    subtitle: "Credibility With Engineering Teams",
    summary:
      "Hands-on enterprise software and BI knowledge that lets me ask sharper questions, assess feasibility quickly, and collaborate effortlessly with developers.",
    contextNote:
      "Oracle PL/SQL, C# & ASP.NET applied professionally; Java, React, Node.js & BI through SLIIT and coursework.",
    icon: "code",
    items: [
      { name: "Oracle SQL / PL-SQL", context: "Professional" },
      { name: "C# & ASP.NET", context: "Professional" },
      { name: "API Documentation", context: "Professional" },
      { name: "Business Intelligence", context: "Learning" },
      { name: "Java & Spring Boot", context: "Academic" },
      { name: "React & Node.js", context: "Academic" },
      { name: "MongoDB & MySQL", context: "Academic" },
      { name: "Docker & Kubernetes", context: "Learning" },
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
    peopleHighlight:
      "Cross-functional agile demos · Stakeholder requirement alignment · UAT facilitation · Live user support",
    overview:
      "Working at the bridge between business stakeholders and engineering teams—translating operational requirements into IFS Cloud procurement and order management capabilities, leading UAT validation, and supporting production stability.",
    contributions: [
      "Partnered with business stakeholders and developers in technical discussions and agile solution demos to confirm deliveries matched real operational workflows.",
      "Analyzed business requirements and translated process needs into customized IFS Cloud procurement and order management functionality.",
      "Coordinated User Acceptance Testing (UAT), mandatory-field compliance checks, and release deployments to ensure smooth rollouts.",
      "Monitored live production systems, investigated replication and functional issues, and communicated timely resolutions to keep operations dependable.",
      "Implemented PL/SQL business logic and projection models that automated service and workflow steps end to end.",
      "Collaborated across agile milestones and code reviews to uphold modular architecture and clear cross-team quality standards.",
    ],
    focusTags: [
      "Stakeholder Alignment",
      "Solution Demos",
      "UAT & Rollout",
      "IFS Cloud",
      "Agile Milestones",
      "Production Support",
      "PL/SQL",
    ],
  },
  {
    id: "srilankan-airlines",
    company: "Sri Lankan Airlines",
    role: "Intern Software Engineer",
    period: "February 2025 – July 2025",
    current: false,
    domain: "Enterprise Web Applications & User Documentation",
    peopleHighlight:
      "End-user manuals · API & project documentation · Collaborative aviation IT team",
    overview:
      "Combined enterprise web application maintenance with clear, human-friendly documentation so internal teams and developers could adopt and maintain aviation software confidently.",
    contributions: [
      "Authored structured user manuals, API documentation, and project reports to bridge technical implementation and everyday user adoption.",
      "Collaborated closely with senior developers in a structured version-controlled workflow to deliver and maintain internal web applications.",
      "Assisted with building and maintaining enterprise web features using C# and ASP.NET aligned with operational team needs.",
    ],
    focusTags: [
      "User Manuals",
      "Technical Documentation",
      "Team Collaboration",
      "C# & ASP.NET",
      "API Docs",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eco-waste-manager",
    index: "01",
    category: "Stakeholder Operations & Workflow",
    title: "Eco-Waste Manager",
    subtitle:
      "Stakeholder-connected waste management platform aligning residents, collection crews, and billing administrators around one transparent workflow.",
    stakeholderValue:
      "Unified 3 distinct user groups—residents, field crews, and municipal billing teams—eliminating missed pickups and manual handoff friction.",
    image: "/images/project-ecowaste.jpg",
    problemStatement:
      "Municipal and residential waste operations often suffer from fragmented communication between residents, collection crews, and billing administrators—leading to missed pickups, unclear schedules, and inefficient routes.",
    solutionOverview:
      "A business-process-oriented full-stack platform designed around real stakeholder roles, connecting resident waste tracking, RFID-enabled bin identification, special pickup scheduling, and automated billing notifications.",
    keyFeatures: [
      "Resident waste tracking and RFID-enabled bin identification",
      "End-to-end waste collection workflow coordination",
      "Special pickup request and scheduling management for households",
      "Route optimization support for field collection teams",
      "Accounts, billing management, and automated email updates via Nodemailer",
    ],
    contributions: [
      "Mapped end-to-end operational workflows across residents, collection crews, and administrative billing teams",
      "Translated multi-role stakeholder journeys into full-stack MongoDB, Express.js, React, and Node.js modules",
      "Implemented proactive email notification and billing communication flows using Nodemailer",
    ],
    technologies: [
      "Workflow Mapping",
      "MongoDB",
      "Node.js",
      "Express.js",
      "React",
      "Nodemailer",
    ],
  },
  {
    id: "flux-energy-audit",
    index: "02",
    category: "Decision Support & Sustainability BI",
    title: "Flux Energy Audit | AI-Powered Sustainability Platform",
    subtitle:
      "Decision-support platform turning complex environmental and tariff data into clear, actionable energy and cost insights for property managers.",
    stakeholderValue:
      "Empowers non-technical property managers with plain-language AI spending insights, solar ROI estimates, and carbon visibility.",
    image: "/images/project-flux.jpg",
    problemStatement:
      "Organizations and property managers struggle to turn scattered weather data, utility tariffs, and solar metrics into clear financial and carbon-reduction decisions.",
    solutionOverview:
      "A data-driven sustainability and business intelligence platform combining environmental APIs (OpenWeather, NREL, Climatiq) with Google Gemini AI to guide practical energy-saving strategies and behavior change.",
    keyFeatures: [
      "Weather-aware energy audits powered by OpenWeather context data",
      "Solar potential and ROI estimation using NREL integration",
      "Carbon footprint tracking via Climatiq environmental calculations",
      "Automated billing and plain-language AI spending insights via Google Gemini AI",
      "Full-stack reliability validation with Jest, Supertest, and Artillery.io",
      "Cloud-native deployment with secure JWT-based user access",
    ],
    contributions: [
      "Designed intuitive analytical dashboards and audit journeys tailored for clear stakeholder decision-making",
      "Integrated external environmental and energy APIs into a unified Node.js/Express backend with MongoDB",
      "Validated API reliability and performance using Jest, Supertest, and Artillery.io",
    ],
    technologies: [
      "Business Insights",
      "React",
      "Node.js",
      "MongoDB",
      "Google Gemini AI",
      "OpenWeather",
      "NREL",
      "Climatiq",
      "Jest",
      "Artillery.io",
    ],
  },
  {
    id: "health-monitoring",
    index: "03",
    category: "Care Coordination & Distributed Systems",
    title: "AI-Based Microservices Remote Health Monitoring Application",
    subtitle:
      "Multi-role telemedicine platform coordinating patient onboarding, doctor availability, virtual consultations, and billing across nine services.",
    stakeholderValue:
      "Streamlined patient-doctor care journeys with role-based access, AI-assisted pre-visit triage, and automated appointment & billing updates.",
    image: "/images/project-health.jpg",
    problemStatement:
      "Remote healthcare requires smoothly coordinating patients, doctors, scheduling, consultations, and billing while keeping sensitive health data protected across distinct user roles.",
    solutionOverview:
      "Designed as a nine-service architecture orchestrated through Spring Cloud Gateway and Eureka Service Discovery, paired with a clean React frontend, RBAC security, and AI-assisted symptom triage.",
    keyFeatures: [
      "Nine independent services coordinated via Spring Cloud Gateway and Eureka Server",
      "Dedicated doctor availability, appointment scheduling, and payment modules",
      "AI-powered symptom analysis using Google Gemini API to assist initial patient triage",
      "Virtual consultation workflows with strict role-based access control (RBAC)",
      "Automated billing and email/SMS notification journeys",
      "Containerized deployment using Docker Compose and Kubernetes",
    ],
    contributions: [
      "Modeled patient, doctor, and billing interaction flows across Spring Boot 3 microservices with MySQL",
      "Configured centralized API Gateway routing, Eureka service discovery, and role-based access control",
      "Integrated Google Gemini API for structured patient triage guidance and connected React UI workflows",
    ],
    technologies: [
      "Role-Based Workflows",
      "Spring Boot 3",
      "Spring Cloud",
      "React",
      "Tailwind CSS",
      "MySQL",
      "Google Gemini API",
      "Docker Compose",
      "Kubernetes",
    ],
    disclaimer:
      "Note: The AI symptom analysis module is designed as an informational triage aid and does not provide definitive medical diagnoses.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    qualification:
      "BSc (Hons) in Information Technology, specializing in Software Engineering",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    status: "Final Year",
    focusTag: "Technical Foundation",
    relevanceNote:
      "Strong grounding in systems architecture, agile software delivery, and enterprise engineering.",
  },
  {
    qualification: "Advanced Certification in HRM (ACHRM)",
    institution: "Chartered Institute of Personnel Management Sri Lanka (CIPM)",
    status: "Completed",
    focusTag: "People & Organizational Edge",
    relevanceNote:
      "Formal training in human resource management, organizational behavior, and people-centered communication.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "The Business Intelligence Analyst Course 2026",
    provider: "Udemy",
  },
  {
    title: "AI/ML Engineer — Stage 1 and 2",
    provider: "SLIIT",
  },
  {
    title: "Learn DevOps: Docker, Kubernetes, Terraform and Azure DevOps",
    provider: "Udemy",
  },
];

export const CONTACT_ROLE_TOPICS = [
  {
    label: "Business Analyst",
    subject: "Business Analyst Opportunity — Bhagya Adikari",
  },
  {
    label: "ERP Functional Consultant",
    subject: "ERP Functional Consultant Opportunity — Bhagya Adikari",
  },
  {
    label: "Customer Success / Support",
    subject: "Customer Success / Implementation Role — Bhagya Adikari",
  },
  {
    label: "Project / Agile Delivery",
    subject: "Project Coordinator / Scrum Master Role — Bhagya Adikari",
  },
] as const;
