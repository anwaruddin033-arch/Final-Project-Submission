import { Service, Project, TeamMember, ContactMessage, Category, Testimonial } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Cloud Architecture & DevOps', slug: 'cloud-devops', type: 'service', description: 'Enterprise cloud migration, Kubernetes clusters, and automated CI/CD pipelines.' },
  { id: 2, name: 'Custom Software Engineering', slug: 'software-engineering', type: 'service', description: 'Scalable backend microservices, robust web platforms, and API systems.' },
  { id: 3, name: 'AI & Data Engineering', slug: 'ai-data', type: 'service', description: 'Machine learning pipelines, predictive modeling, and intelligent business automations.' },
  { id: 4, name: 'Cybersecurity & Compliance', slug: 'cybersecurity', type: 'service', description: 'Vulnerability assessment, penetration testing, and zero-trust infrastructure.' },
  { id: 5, name: 'Mobile & Web Apps', slug: 'mobile-web', type: 'service', description: 'Cross-platform mobile applications (React Native/Flutter) and responsive enterprise portals.' },
  { id: 6, name: 'UI/UX & Product Design', slug: 'ui-ux', type: 'service', description: 'User journey mapping, design systems, interactive prototypes, and conversion optimization.' },
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 1,
    title: 'Enterprise Cloud Migration & DevOps',
    short_description: 'Modernize legacy workloads with multi-cloud architecture, infrastructure as code, and resilient zero-downtime deployment pipelines.',
    description: 'TechNova Solutions engineers highly available, fault-tolerant cloud environments on AWS, Google Cloud, and Azure. We transition traditional monolithic architectures to containerized microservices managed by Kubernetes, implement automated Terraform Infrastructure as Code (IaC), and streamline continuous delivery to slash deployment cycles by 80%.',
    category: 'Cloud Architecture & DevOps',
    image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/cloud_devops_01',
    features: [
      'Multi-cloud Strategy (AWS, GCP, Azure)',
      'Kubernetes & Docker Container Orchestration',
      'Terraform Infrastructure as Code (IaC)',
      'Zero-Downtime CI/CD Automated Pipelines',
      '24/7 Cloud Monitoring & Incident SLA'
    ],
    technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'GitLab CI', 'Prometheus'],
    price_starting: '$4,500 / mo',
    deliverables: ['Full Cloud Architecture Blueprint', 'Automated Deployment Scripts', 'Disaster Recovery Plan', 'Team Handover Workshop'],
    created_at: '2025-01-15 09:30:00',
    updated_at: '2025-02-10 14:15:00'
  },
  {
    id: 2,
    title: 'Bespoke Web & Enterprise Portal Development',
    short_description: 'Custom full-stack web platforms engineered with modern PHP, Node.js, and high-performance databases tailored to core business processes.',
    description: 'We construct secure, mission-critical web applications, ERP integrations, customer portals, and internal enterprise dashboards. Built following strict MVC patterns, SOLID principles, and OWASP Top 10 security guidelines, our applications process millions of transactions while maintaining sub-second response times.',
    category: 'Custom Software Engineering',
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/enterprise_web_02',
    features: [
      'Custom CRM, ERP, and Client Portals',
      'RESTful & GraphQL API Architectures',
      'High-Concurrency Database Optimization',
      'Role-Based Access Control (RBAC)',
      'Third-party Payment & Webhook Integrations'
    ],
    technologies: ['PHP 8.3', 'MySQL / PostgreSQL', 'TypeScript', 'Tailwind CSS', 'Redis', 'Docker'],
    price_starting: '$3,800 / project',
    deliverables: ['Production Codebase', 'API Swagger Documentation', 'Database Schema DDL', '30-Day Post-Launch Support'],
    created_at: '2025-01-18 11:00:00',
    updated_at: '2025-02-12 16:40:00'
  },
  {
    id: 3,
    title: 'Applied AI & Intelligent Automation',
    short_description: 'Empower operational efficiency through generative AI integrations, predictive data analytics, and custom document processing workflows.',
    description: 'Harness the power of cutting-edge LLMs, machine learning models, and smart automation pipelines. From conversational customer intelligence assistants to real-time anomaly detection in financial data, TechNova builds secure AI solutions compliant with enterprise data governance and privacy policies.',
    category: 'AI & Data Engineering',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/ai_engineering_03',
    features: [
      'Custom LLM Fine-Tuning & RAG Pipelines',
      'Intelligent OCR & Document Extraction',
      'Predictive Analytics & Forecasting Models',
      'Automated Workflow & Ticket Triage',
      'Strict Data Privacy & Model Safety Guardrails'
    ],
    technologies: ['Python', 'Gemini API', 'LangChain', 'FastAPI', 'PyTorch', 'Vector DB'],
    price_starting: '$5,200 / project',
    deliverables: ['Custom AI Service Endpoint', 'Evaluation & Accuracy Benchmark', 'Integration SDK', 'Data Pipeline ETL Scripts'],
    created_at: '2025-01-20 13:45:00',
    updated_at: '2025-02-15 10:20:00'
  },
  {
    id: 4,
    title: 'Cybersecurity Audit & Threat Mitigation',
    short_description: 'Comprehensive vulnerability scanning, penetration testing, code auditing, and compliance readiness (ISO 27001, SOC 2, GDPR).',
    description: 'Defend your digital assets against evolving attack vectors. Our certified security professionals conduct black-box/white-box penetration assessments, code security audits, database hardening, and implement zero-trust network architectures to guarantee ironclad protection.',
    category: 'Cybersecurity & Compliance',
    image_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/cybersecurity_04',
    features: [
      'Full Network & Web Penetration Testing',
      'Static & Dynamic Code Security Audits (SAST/DAST)',
      'Database Encryption & Secret Management',
      'Incident Response & Disaster Recovery Planning',
      'Compliance Readiness (SOC 2, ISO 27001, HIPAA)'
    ],
    technologies: ['Wireshark', 'Burp Suite', 'SonarQube', 'HashiCorp Vault', 'WAF Systems'],
    price_starting: '$2,900 / audit',
    deliverables: ['Detailed Executive Risk Report', 'Technical Remediation Guide', 'Post-Patch Verification', 'Security Compliance Certificate'],
    created_at: '2025-01-22 15:10:00',
    updated_at: '2025-02-18 09:00:00'
  },
  {
    id: 5,
    title: 'Cross-Platform Mobile Application Development',
    short_description: 'Intuitive, native-grade mobile apps for iOS and Android built with React Native and Flutter, backed by real-time cloud sync.',
    description: 'We turn ambitious mobile concepts into top-rated App Store & Google Play experiences. From biometric authentication and real-time push notifications to offline-first SQLite synchronization and frictionless in-app purchases, we engineer apps that users love.',
    category: 'Mobile & Web Apps',
    image_url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/mobile_apps_05',
    features: [
      'iOS and Android Single-Codebase Performance',
      'Offline-First Local Data Persistence',
      'Biometric Login & Hardware Sensor Integration',
      'Real-time Chat & Push Notification Systems',
      'End-to-End App Store Deployment & Review Handling'
    ],
    technologies: ['React Native', 'Flutter', 'Firebase', 'GraphQL', 'Swift', 'Kotlin'],
    price_starting: '$4,200 / project',
    deliverables: ['Store-ready IPA & APK Packages', 'Source Code Repository', 'Figma Design System Files', 'Backend API Connector'],
    created_at: '2025-01-25 10:00:00',
    updated_at: '2025-02-19 11:30:00'
  },
  {
    id: 6,
    title: 'UI/UX Design Systems & Product Strategy',
    short_description: 'Human-centered interface design, comprehensive Figma design systems, wireframing, interactive prototypes, and usability testing.',
    description: 'Transform complex workflows into seamless, delightful digital products. Our product design team conducts deep customer interviews, constructs reusable tokenized design systems in Figma, and crafts responsive user interfaces that elevate user engagement and brand trust.',
    category: 'UI/UX & Product Design',
    image_url: 'https://images.unsplash.com/photo-1581291518655-9523c932edcf?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/services/uiux_design_06',
    features: [
      'Comprehensive Design Systems & Atomic Components',
      'Interactive Figma Prototyping & User Testing',
      'Information Architecture & Wireframe Journeys',
      'WCAG 2.1 AA Accessibility Verification',
      'Detailed Developer Handoff Specs'
    ],
    technologies: ['Figma', 'Adobe XD', 'Storybook', 'Miro', 'Tailwind Design Tokens'],
    price_starting: '$2,500 / project',
    deliverables: ['Master Figma Workspace', 'Exported Design Tokens (JSON/CSS)', 'Component Usage Documentation', 'Clickable Prototype Link'],
    created_at: '2025-01-28 14:00:00',
    updated_at: '2025-02-20 15:45:00'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'ApexFinance - Real-time Core Banking Engine',
    description: 'Architected a microservices-based transaction processing engine handling $120M+ monthly transactions with 99.999% uptime and instant fraud detection.',
    category: 'FinTech',
    client: 'Apex Global Financial Group',
    completion_date: 'November 2024',
    live_url: 'https://apexfinance.example.com',
    image_url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/apex_finance_01',
    tags: ['Cloud Architecture', 'MySQL Cluster', 'PHP 8 / Node', 'Redis', 'High Security'],
    metrics: '99.999% uptime & 45ms average API latency',
    created_at: '2024-11-20 10:00:00',
    updated_at: '2024-12-05 14:00:00'
  },
  {
    id: 2,
    title: 'MediPulse - HIPAA-Compliant Telehealth Hub',
    description: 'Built a secure telemedicine portal connecting 50,000+ patients with certified doctors featuring end-to-end encrypted video consults and electronic health records.',
    category: 'HealthTech',
    client: 'MediPulse Health Network',
    completion_date: 'January 2025',
    live_url: 'https://medipulse.example.com',
    image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/medipulse_health_02',
    tags: ['WebRTC', 'HIPAA Secure', 'Cloudinary Medical Records', 'React', 'PHP Backend'],
    metrics: '50k+ active patients & 4.9 App Store rating',
    created_at: '2025-01-10 11:30:00',
    updated_at: '2025-01-25 16:20:00'
  },
  {
    id: 3,
    title: 'Veloce Logistics - AI Route Optimization SaaS',
    description: 'Developed an intelligent supply chain management platform reducing fleet transit fuel costs by 22% using automated genetic route scheduling algorithms.',
    category: 'Logistics & AI',
    client: 'Veloce Freight Systems',
    completion_date: 'December 2024',
    live_url: 'https://velocelogistics.example.com',
    image_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/veloce_logistics_03',
    tags: ['AI Routing', 'Fleet Telematics', 'MySQL Geospatial', 'Docker', 'Vue / React'],
    metrics: '22% fuel reduction & $1.4M saved in FY24',
    created_at: '2024-12-15 08:45:00',
    updated_at: '2025-01-08 12:00:00'
  },
  {
    id: 4,
    title: 'Aura Luxe - Global Headless E-Commerce Brand',
    description: 'Engineered a lightning-fast headless e-commerce store with omnichannel inventory sync, multi-currency checkout, and sub-second page loads globally.',
    category: 'E-Commerce',
    client: 'Aura Luxury Goods Intl.',
    completion_date: 'February 2025',
    live_url: 'https://auraluxe.example.com',
    image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/aura_luxe_04',
    tags: ['Headless Commerce', 'Stripe Global', 'Cloudinary CDN', 'Tailwind', 'PHP REST API'],
    metrics: '310% conversion bump & 0.8s load time',
    created_at: '2025-02-01 13:00:00',
    updated_at: '2025-02-18 17:30:00'
  },
  {
    id: 5,
    title: 'CloudGuard - DevSecOps Zero Trust Platform',
    description: 'Designed a unified cloud security scanner checking 500+ AWS & Kubernetes configurations continuously against CIS compliance benchmarks.',
    category: 'Cybersecurity',
    client: 'CloudGuard Cyber Systems',
    completion_date: 'October 2024',
    live_url: 'https://cloudguard.example.com',
    image_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/cloudguard_05',
    tags: ['DevSecOps', 'Automated SAST', 'PostgreSQL', 'Golang / PHP', 'Cloud Monitoring'],
    metrics: '99.4% vulnerability discovery rate in CI/CD',
    created_at: '2024-10-12 09:15:00',
    updated_at: '2024-11-01 15:40:00'
  },
  {
    id: 6,
    title: 'SkillMatrix - Enterprise Talent & LMS Platform',
    description: 'Created a collaborative corporate learning management suite with interactive coding challenges, live webinar integrations, and automated certification issuance.',
    category: 'EdTech',
    client: 'NextGen Educational Group',
    completion_date: 'November 2024',
    live_url: 'https://skillmatrix.example.com',
    image_url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
    image_public_id: 'technova/projects/skillmatrix_06',
    tags: ['LMS', 'Video Streaming', 'Cloudinary Storage', 'PHP PDO', 'Full Analytics'],
    metrics: '120k+ certifications awarded in 6 months',
    created_at: '2024-11-05 14:20:00',
    updated_at: '2024-11-28 10:10:00'
  }
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 1,
    name: 'Alexander Sterling',
    position: 'Chief Executive Officer & Cloud Architect',
    bio: 'Former Principal Cloud Architect with 14+ years of experience leading enterprise digital modernization across Fortune 500 companies.',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    image_public_id: 'technova/team/alexander_sterling_01',
    skills: ['Enterprise Strategy', 'AWS Solutions Architect Pro', 'System Design', 'DevOps'],
    linkedin_url: 'https://linkedin.com/in/alexander-sterling',
    github_url: 'https://github.com/alex-sterling',
    email: 'alexander@technovasolutions.com',
    created_at: '2024-01-10 08:00:00',
    updated_at: '2024-12-01 10:00:00'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    position: 'Chief Technology Officer & Security Lead',
    bio: 'Certified Ethical Hacker (CEH) and backend engineering veteran specializing in PHP core frameworks, high-throughput databases, and zero-trust systems.',
    image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    image_public_id: 'technova/team/elena_rostova_02',
    skills: ['Cybersecurity', 'PHP 8 Architecture', 'MySQL Tuning', 'CISSP'],
    linkedin_url: 'https://linkedin.com/in/elena-rostova',
    github_url: 'https://github.com/elena-tech',
    email: 'elena@technovasolutions.com',
    created_at: '2024-01-10 08:30:00',
    updated_at: '2024-12-01 10:00:00'
  },
  {
    id: 3,
    name: 'Marcus Vance',
    position: 'Head of AI & Data Engineering',
    bio: 'Pioneering practical applications of generative AI, predictive machine learning, and scalable vector pipelines for commercial business workflows.',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    image_public_id: 'technova/team/marcus_vance_03',
    skills: ['GenAI / LLMs', 'Python / PyTorch', 'Data Pipelines', 'FastAPI'],
    linkedin_url: 'https://linkedin.com/in/marcus-vance',
    github_url: 'https://github.com/marcus-vance-ai',
    email: 'marcus@technovasolutions.com',
    created_at: '2024-02-01 09:00:00',
    updated_at: '2024-12-01 10:00:00'
  },
  {
    id: 4,
    name: 'Sophia Chen',
    position: 'Lead UX Architect & Design Director',
    bio: 'Award-winning product designer dedicated to crafting mathematically balanced design systems, intuitive interfaces, and high-conversion client journeys.',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    image_public_id: 'technova/team/sophia_chen_04',
    skills: ['Design Systems', 'Figma Master', 'User Research', 'Accessibility'],
    linkedin_url: 'https://linkedin.com/in/sophia-chen-ux',
    github_url: 'https://github.com/sophiachen',
    email: 'sophia@technovasolutions.com',
    created_at: '2024-02-15 09:30:00',
    updated_at: '2024-12-01 10:00:00'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    client_name: 'David K. Morrison',
    company: 'Apex Global Financial',
    role: 'Chief Information Officer',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'TechNova Solutions completely overhauled our legacy banking core into a resilient cloud setup. Their security rigor, PHP/MySQL database architecture, and 24/7 dedication saved us months of downtime risk.',
    project_type: 'Core Banking Engine'
  },
  {
    id: 2,
    client_name: 'Sarah Jenkins, MD',
    company: 'MediPulse Health',
    role: 'Medical Director & Founder',
    avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'The telehealth platform developed by TechNova operates flawlessly. Video sessions connect in milliseconds, medical assets load securely via Cloudinary, and compliance was passed on first audit.',
    project_type: 'Telehealth Portal'
  },
  {
    id: 3,
    client_name: 'Robert Hastings',
    company: 'Veloce Logistics Systems',
    role: 'VP of Global Operations',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    rating: 5,
    content: 'The algorithmic route optimizer built by Alexander and Marcus reduced our logistics costs by 22% in the first quarter. Truly a world-class IT consultancy.',
    project_type: 'AI Logistics Platform'
  }
];

export const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 1,
    name: 'Jonathan Miller',
    email: 'j.miller@novacapital.com',
    phone: '+1 (415) 882-9012',
    subject: 'Enterprise Cloud Migration RFP',
    message: 'Hello TechNova Team, We are looking to migrate our on-premise transactional servers to a hybrid AWS/Kubernetes architecture within Q3. We would like to schedule a technical discovery call next Tuesday.',
    status: 'read',
    created_at: '2025-02-20 14:32:00'
  },
  {
    id: 2,
    name: 'Amanda Brooks',
    email: 'abrooks@healthbridge.org',
    phone: '+1 (212) 555-0189',
    subject: 'HIPAA Security Audit & Portal Upgrade',
    message: 'We are seeking an accredited cybersecurity partner to conduct black-box penetration testing on our patient data portal and advise on Cloudinary secure document uploads.',
    status: 'unread',
    created_at: '2025-02-22 09:15:00'
  },
  {
    id: 3,
    name: 'Liam Zhang',
    email: 'liam@nexustech.io',
    phone: '+1 (650) 492-3310',
    subject: 'Custom AI Automation Pipeline',
    message: 'We want to integrate automated ticket classification and intelligent customer response workflows into our existing CRM using modern LLMs. What is your typical timeline for MVP delivery?',
    status: 'unread',
    created_at: '2025-02-23 02:40:00'
  }
];

export const INITIAL_ADMIN: { username: string; email: string; role: string; password_hash_example: string } = {
  username: 'admin',
  email: 'admin@technovasolutions.com',
  role: 'Super Administrator',
  password_hash_example: '$2y$10$e8wYF8lZ70jH3R... (Admin@12345)'
};
