/**
 * ====================================================================
 * PORTFOLIO DATA CONFIGURATION — SHOBHA SHARMA
 * ====================================================================
 * Loaded directly from Shobha's GitHub & LinkedIn profiles
 */

const portfolioData = {
  // ------------------------------------------------------------------
  // 1. Personal Information & Header
  // ------------------------------------------------------------------
  personal: {
    name: "Shobha Sharma",
    title: "Full Stack Developer",
    subtitle: "Frontend Developer at Koncept Software Solutions with 2+ years of experience shipping production web platforms, an enterprise client portal, a published Android app, and scalable full-stack applications.",
    roles: [
      "Full Stack Developer",
      "React.js & Redux Specialist",
      "Frontend Developer @ Koncept Software",
      "Node.js & MongoDB Developer",
      "UI/UX & Performance Craftsman"
    ],
    location: "Delhi NCR / New Delhi, India",
    email: "shobhasharma.dev@gmail.com",
    phone: "+91 (Available on Request)",
    status: "Open to Full-Time Roles (Delhi NCR, Gurugram, Noida, Remote)",
    availableForHire: true,
    resumeLink: "#contact",
    avatarUrl: "https://avatars.githubusercontent.com/u/192982598?v=4",
    fallbackAvatarUrl: "assets/images/profile-placeholder.svg",
    socialLinks: {
      github: "https://github.com/Shobha162",
      linkedin: "https://www.linkedin.com/in/shobha-sharma3/",
      email: "mailto:shobhasharma.dev@gmail.com"
    }
  },

  // ------------------------------------------------------------------
  // 2. Quick Highlight Stats
  // ------------------------------------------------------------------
  stats: [
    { number: "2+ Years", label: "Production Experience" },
    { number: "1 App", label: "Published on Google Play" },
    { number: "40+ APIs", label: "Integrated Endpoints" },
    { number: "100%", label: "Responsive & Pixel-Perfect" }
  ],

  // ------------------------------------------------------------------
  // 3. About Me Section
  // ------------------------------------------------------------------
  about: {
    badge: "About Me",
    heading: "Frontend Developer with 2+ Years of Experience, Expanding into Full-Stack Engineering",
    intro: "Hi, I'm Shobha Sharma! I am a passionate Full Stack Developer currently working as a Frontend Developer at Koncept Software Solutions in New Delhi. I specialize in turning complex designs into high-performance, pixel-perfect, and user-centric production web applications.",
    paragraphs: [
      "Over the past 2 years, I have engineered and shipped production products from scratch: including a published Android application on Google Play Store, an enterprise client portal (LegalPapersIndia) serving thousands of regulatory filings across 40+ REST API endpoints, and comprehensive CRM/ERP management systems.",
      "My core frontend stack includes React 19, Redux Toolkit, Tailwind CSS, Vite, and JavaScript (ES6+). I focus heavily on state persistence, dynamic data visualization (Recharts & Chart.js), report generation (PDF & Excel), and responsive breakpoints.",
      "I am currently expanding my capabilities into full-stack engineering with Node.js, Express, and MongoDB, alongside TypeScript and Playwright test automation to build robust, scalable, end-to-end digital solutions."
    ],
    infoGrid: [
      { label: "Role", value: "Full Stack Developer" },
      { label: "Current Company", value: "Koncept Software Solutions" },
      { label: "Experience", value: "2+ Years in Production" },
      { label: "Location", value: "Delhi NCR / Noida / Gurugram / Remote" },
      { label: "Primary Stack", value: "React 19, Redux Toolkit, Tailwind, Node.js" },
      { label: "Open To", value: "Full-Time Software Engineer / Full-Stack Roles" }
    ],
    coreValues: [
      {
        icon: "layout",
        title: "Pixel-Perfect UI",
        desc: "Translating Figma & UI mockups down to the exact breakpoint with flawless responsiveness."
      },
      {
        icon: "zap",
        title: "State & API Architecture",
        desc: "Expert in Redux Toolkit, persistent state, and integrating 40+ RESTful API endpoints seamlessly."
      },
      {
        icon: "shield",
        title: "Secure Protected Routing",
        desc: "JWT-based authentication, token refresh rotation, and multi-role user dashboards."
      },
      {
        icon: "sparkles",
        title: "Continuous Learning",
        desc: "Active hands-on growth in Node.js, Express, MongoDB, TypeScript, and Playwright."
      }
    ]
  },

  // ------------------------------------------------------------------
  // 4. Skills Matrix (Categorized)
  // ------------------------------------------------------------------
  skillCategories: [
    { id: "all", name: "All Skills" },
    { id: "frontend", name: "Frontend" },
    { id: "backend", name: "Backend" },
    { id: "tools", name: "Tools & Testing" },
    { id: "libraries", name: "UI & Libraries" }
  ],

  skills: [
    // Frontend
    { name: "React 19 & React.js", category: "frontend", level: "Expert", badge: "Core Stack" },
    { name: "Redux Toolkit & Persist", category: "frontend", level: "Advanced", badge: "State Mgmt" },
    { name: "JavaScript (ES6+)", category: "frontend", level: "Advanced", badge: "Core" },
    { name: "TypeScript", category: "frontend", level: "Intermediate", badge: "Active Learning" },
    { name: "Tailwind CSS (v4)", category: "frontend", level: "Advanced", badge: "Styling" },
    { name: "HTML5 & Semantic Web", category: "frontend", level: "Expert", badge: "Markup" },
    { name: "CSS3 & Modern Layouts", category: "frontend", level: "Expert", badge: "Responsive" },
    { name: "Vite", category: "frontend", level: "Advanced", badge: "Build Tool" },

    // Backend
    { name: "Node.js", category: "backend", level: "Intermediate", badge: "Backend" },
    { name: "Express.js", category: "backend", level: "Intermediate", badge: "REST APIs" },
    { name: "MongoDB & Mongoose", category: "backend", level: "Intermediate", badge: "Database" },
    { name: "RESTful API Integration", category: "backend", level: "Expert", badge: "40+ Endpoints" },
    { name: "JWT Auth & Protected Routes", category: "backend", level: "Advanced", badge: "Security" },

    // UI & Libraries
    { name: "Recharts & Chart.js", category: "libraries", level: "Advanced", badge: "Analytics" },
    { name: "Material UI & Ant Design", category: "libraries", level: "Advanced", badge: "Components" },
    { name: "React Hook Form", category: "libraries", level: "Advanced", badge: "Validation" },
    { name: "PDF & Excel Export", category: "libraries", level: "Advanced", badge: "Reports" },

    // Tools & Testing
    { name: "Git & GitHub", category: "tools", level: "Advanced", badge: "Version Control" },
    { name: "Postman", category: "tools", level: "Advanced", badge: "API Testing" },
    { name: "Playwright", category: "tools", level: "Intermediate", badge: "Automation" },
    { name: "Chrome DevTools", category: "tools", level: "Advanced", badge: "Debugging" }
  ],

  // ------------------------------------------------------------------
  // 5. Featured Projects
  // ------------------------------------------------------------------
  projectCategories: [
    { id: "all", name: "All Projects" },
    { id: "production", name: "Production & Live" },
    { id: "fullstack", name: "Full Stack & CRM" }
  ],

  projects: [
    {
      id: "project-crm",
      title: "Enterprise CRM & Business Management Platform",
      category: "fullstack",
      subtitle: "A comprehensive enterprise CRM frontend built with React 19, Redux Toolkit & Vite.",
      description: "A production-grade CRM platform featuring real-time dashboard metrics, customer & employee management, supplier catalogs, purchase orders, task workflows, and JWT authentication. Fully integrated with REST APIs, supporting dynamic PDF invoice generation and Excel report exports.",
      image: "assets/images/project-crm.svg",
      featured: true,
      tags: ["React 19", "Redux Toolkit", "Vite", "Tailwind CSS", "Recharts", "JWT Auth", "REST APIs", "PDF/Excel Export"],
      liveUrl: "https://github.com/Shobha162/CRM-project",
      githubUrl: "https://github.com/Shobha162/CRM-project",
      highlights: [
        "Interactive dashboard analytics with Recharts and Chart.js for revenue, customer trends, and pending orders.",
        "End-to-end modules: Customers, Employees, Suppliers, Purchase Orders, and Task tracker.",
        "Secure JWT authentication with role-based dashboard access and token persistence via Redux Persist.",
        "Automated client-side PDF document generation (@react-pdf/renderer) and Excel data export (xlsx)."
      ]
    },
    {
      id: "project-legalpapers",
      title: "LegalPapersIndia — Enterprise Compliance Platform & App",
      category: "production",
      subtitle: "Production regulatory compliance portal & published Google Play Android app.",
      description: "Engineered the complete frontend for LegalPapersIndia, a nationwide business services platform. Includes a live client portal and published Google Play Android application handling GST registration, FSSAI licenses, MCA company incorporations, and trademark filings across 40+ REST API endpoints.",
      image: "assets/images/project-legalpapers.svg",
      featured: true,
      tags: ["React", "Android App", "Redux", "40+ REST APIs", "JWT Auth", "Tailwind CSS", "Document Vault"],
      liveUrl: "https://legalpapersindia.in",
      githubUrl: "https://github.com/Shobha162",
      highlights: [
        "Shipped a published Android app on Google Play Store alongside the production web portal.",
        "Integrated over 40+ RESTful API endpoints for application tracking, compliance updates, and document verification.",
        "Multi-role user portal (Client, CA, Admin) with secure document vault uploads and status timelines.",
        "100% mobile-first, responsive, and cross-browser compatible architecture."
      ]
    },
    {
      id: "project-erp",
      title: "Enterprise ERP & Financial Accounting Platform",
      category: "production",
      subtitle: "Multi-tenant financial accounting, general ledger, and invoicing platform.",
      description: "An ongoing enterprise-grade ERP and financial accounting suite built to streamline invoicing, balance sheets, accounts receivable/payable, and automated GST/tax calculation for commercial clients.",
      image: "assets/images/project-erp.svg",
      featured: true,
      tags: ["React 19", "Redux Toolkit", "REST APIs", "Financial Ledger", "Material UI", "Tailwind CSS"],
      liveUrl: "https://github.com/Shobha162",
      githubUrl: "https://github.com/Shobha162",
      highlights: [
        "General Ledger & transaction reconciliation system with multi-currency support.",
        "Automated tax and GST breakdown with live invoice preview.",
        "Granular Role-Based Access Control (RBAC) ensuring financial data privacy.",
        "Built with scalable component architecture for rapid feature rollouts."
      ]
    },
    {
      id: "project-todo",
      title: "TaskFlow — Workflow & Productivity Application",
      category: "fullstack",
      subtitle: "Responsive task tracker with state persistence and priority categorization.",
      description: "An intuitive productivity tool featuring real-time task creation, priority filters (High, Medium, Low), task status toggles, and local storage synchronization for seamless offline persistence.",
      image: "assets/images/project-taskflow.svg",
      featured: false,
      tags: ["JavaScript", "React", "Local Storage", "CSS3", "State Management"],
      liveUrl: "https://github.com/Shobha162/todo-list",
      githubUrl: "https://github.com/Shobha162/todo-list",
      highlights: [
        "Clean, distraction-free UI with smooth micro-interactions.",
        "Persistent state handling across browser reloads.",
        "Custom filterable tags for status and urgency."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // 6. Experience & Education Timeline
  // ------------------------------------------------------------------
  timeline: [
    {
      year: "2024 — Present",
      role: "Frontend Developer",
      company: "Koncept Software Solutions (New Delhi)",
      description: "Engineered scalable production web platforms, an enterprise legal portal with 40+ API integrations, and published an Android application on Google Play Store. Built complex CRM & ERP modules using React 19, Redux Toolkit, and Tailwind CSS.",
      badge: "Current Role"
    },
    {
      year: "2023 — Present",
      role: "Full Stack Development & Expansion",
      company: "Continuous Learning & Projects",
      description: "Expanding backend competencies with Node.js, Express, MongoDB, TypeScript, and Playwright test automation while building real-world full-stack web applications.",
      badge: "Full Stack Growth"
    },
    {
      year: "2020 — 2024",
      role: "Bachelor's Degree in Computer Science / IT",
      company: "University / College",
      description: "Graduated with a solid foundation in Data Structures, Algorithms, Database Management Systems, and Object-Oriented Software Design.",
      badge: "Education"
    }
  ],

  // ------------------------------------------------------------------
  // 7. Contact Details
  // ------------------------------------------------------------------
  contact: {
    heading: "Let's Build Something Amazing Together",
    subtitle: "I am actively open to Full-Time Frontend / Full Stack Developer roles across Delhi NCR, Gurugram, Noida, and Remote worldwide. Feel free to connect!",
    email: "shobhasharma.dev@gmail.com",
    phone: "+91 (Available on Request)",
    location: "Delhi NCR / New Delhi, India (Open to Remote Worldwide)",
    availability: "Immediate / Notice Period"
  }
};
