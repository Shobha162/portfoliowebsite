export const portfolioData = {
  personal: {
    name: "Shobha Sharma",
    title: "Full Stack Developer",
    subtitle: "Full Stack Developer at Koncept Software Solutions with 2+ years of experience building and shipping production web platforms, enterprise client portals, published Android apps, and scalable web solutions.",
    roles: [
      "Full Stack Developer",
      "MERN & React.js Specialist",
      "Full Stack Developer @ Koncept Software",
      "Node.js & MongoDB Developer",
      "UI/UX & Performance Craftsman"
    ],
    location: "Delhi NCR / New Delhi, India",
    email: "shobhasharma.dev@gmail.com",
    phone: "+91 (Available on Request)",
    status: "Open to Full-Time Full Stack Developer Roles (Delhi NCR, Gurugram, Noida, Remote)",
    availableForHire: true,
    resumeLink: "#contact",
    avatarUrl: "https://avatars.githubusercontent.com/u/192982598?v=4",
    fallbackAvatarUrl: "/assets/images/profile-placeholder.svg",
    socialLinks: {
      github: "https://github.com/Shobha162",
      linkedin: "https://www.linkedin.com/in/shobha-sharma3/",
      email: "mailto:shobhasharma.dev@gmail.com"
    }
  },

  stats: [
    { number: "2+ Years", label: "Full Stack Production Exp" },
    { number: "2 Apps", label: "Published on Google Play" },
    { number: "10+ Live", label: "Shipped Projects & Apps" },
    { number: "40+ APIs", label: "Integrated Endpoints" }
  ],

  about: {
    badge: "About Me",
    heading: "Full Stack Developer with 2+ Years of Experience Shipping Production Platforms",
    intro: "Hi, I'm Shobha Sharma! I am a passionate Full Stack Developer currently working at Koncept Software Solutions in New Delhi. I specialize in architecting high-performance, pixel-perfect, and user-centric digital products across frontend and backend technologies.",
    paragraphs: [
      "Over the past 2 years, I have engineered and shipped mission-critical production products: including a published Android application on Google Play Store, an enterprise legal & compliance portal (LegalPapersIndia) serving thousands of regulatory filings across 40+ REST API endpoints, automated billing portals, on-demand apps, and comprehensive CRM/ERP management systems.",
      "My primary stack includes React 19, Redux Toolkit, Tailwind CSS, Vite, Node.js, Express, MongoDB, and modern JavaScript (ES6+). I focus heavily on scalable architecture, state persistence, dynamic analytics (Recharts & Chart.js), report generation (PDF & Excel), and responsive breakpoints.",
      "I bring an end-to-end engineering mindset—from database schema modeling and RESTful API design to crafting seamless, intuitive user experiences that perform flawlessly across all screen sizes."
    ],
    infoGrid: [
      { label: "Role", value: "Full Stack Developer" },
      { label: "Current Company", value: "Koncept Software Solutions" },
      { label: "Experience", value: "2+ Years in Production" },
      { label: "Education", value: "B.Sc Mathematics (PCM) — Kumaun University" },
      { label: "Location", value: "Delhi NCR / Noida / Gurugram / Remote" },
      { label: "Primary Stack", value: "React 19, Redux, Node.js, MongoDB, Tailwind" }
    ],
    coreValues: [
      {
        icon: "layout",
        title: "Full Stack Scalability",
        desc: "Building cohesive platforms that balance responsive frontend UX with scalable backend architectures."
      },
      {
        icon: "zap",
        title: "State & API Architecture",
        desc: "Expert in Redux Toolkit, persistent state, and integrating 40+ RESTful API endpoints seamlessly."
      },
      {
        icon: "shield",
        title: "Production-Grade Security",
        desc: "JWT-based authentication, token rotation, and multi-role user dashboards."
      },
      {
        icon: "sparkles",
        title: "Continuous Innovation",
        desc: "Active hands-on growth in Node.js, Express, MongoDB, TypeScript, and Playwright."
      }
    ]
  },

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
    { name: "TypeScript", category: "frontend", level: "Intermediate", badge: "Strong" },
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

  projectCategories: [
    { id: "all", name: "All Projects" },
    { id: "crm", name: "CRM & ERP Billing" },
    { id: "apps", name: "Mobile Applications" },
    { id: "ecommerce", name: "E-Commerce" },
    { id: "websites", name: "Websites & Portals" }
  ],

  projects: [
    {
      id: "project-legalpapers",
      title: "LegalPapersIndia — Enterprise Compliance Platform",
      category: "websites",
      subtitle: "Nationwide regulatory compliance web portal handling GST, FSSAI, MCA, and Trademark filings.",
      description: "Engineered the comprehensive web platform for LegalPapersIndia, a nationwide business services platform. Includes a live client portal handling corporate registrations, GST filings, FSSAI licensing, and trademark services across 40+ REST API endpoints with multi-role dashboards.",
      image: "/assets/images/project-legalpapers.svg",
      featured: true,
      tags: ["React", "Redux", "40+ REST APIs", "JWT Auth", "Tailwind CSS", "Document Vault"],
      liveUrl: "https://www.legalpapersindia.in/",
      githubUrl: null,
      highlights: [
        "Integrated over 40+ RESTful API endpoints for application tracking, compliance updates, and document verification.",
        "Multi-role user portal (Client, CA, Admin) with secure document vault uploads and status timelines.",
        "100% mobile-first, responsive, and cross-browser compatible architecture."
      ]
    },
    {
      id: "project-legalapp",
      title: "Legal Papers India: Compliance Android App",
      category: "apps",
      subtitle: "Official customer compliance & real-time tracking Android app published on Google Play Store.",
      description: "The official Google Play mobile application for LegalPapersIndia, allowing businesses, founders, and enterprises to track paperwork, upload documents to a secure vault, receive instant status notifications, and communicate directly with compliance experts.",
      image: "/assets/images/project-legalapp.svg",
      featured: true,
      tags: ["Android App", "Google Play Store", "Real-Time Tracking", "Push Notifications", "Document Vault"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.legalpapers.india&hl=en_US",
      githubUrl: null,
      highlights: [
        "Published Android app on Google Play Store with 4.8★ user rating.",
        "Real-time status tracking for GST, FSSAI, and MCA filings with instant push notifications.",
        "Encrypted document vault upload directly from mobile devices."
      ]
    },
    {
      id: "project-billing",
      title: "Neeraj Books — Automated Billing & Inventory Portal",
      category: "crm",
      subtitle: "High-volume enterprise merchant billing, dealer dispatch, and GST invoicing platform.",
      description: "An enterprise-grade merchant billing and inventory management portal for Neeraj Publications (India's leading IGNOU/NIOS academic publisher). Automates order processing, dealer dispatches, batch invoicing, ledger reconciliation, and GST-compliant bill generation.",
      image: "/assets/images/project-billing.svg",
      featured: true,
      tags: ["React", "Automated Billing", "GST Invoicing", "Inventory Management", "REST APIs", "PDF Export"],
      liveUrl: "https://billing.neerajbooks.com/",
      githubUrl: null,
      highlights: [
        "Automated bulk invoice generation with one-click GST print and calculation engine.",
        "Dealer dispatch tracking, warehouse stock status, and account reconciliation.",
        "High-performance data tables handling thousands of active SKU listings."
      ]
    },
    {
      id: "project-drivora-app",
      title: "Drivora — Customer Android App",
      category: "apps",
      subtitle: "Official on-demand driver booking mobile application published on Google Play Store.",
      description: "Official Google Play Android customer application for Drivora, enabling vehicle owners across Delhi NCR to hire verified, professional drivers on-demand with instant booking, OTP-secured trip starts, real-time GPS tracking, and digital payments.",
      image: "/assets/images/project-drivora.svg",
      featured: true,
      tags: ["Android App", "Google Play Store", "Live GPS Tracking", "OTP Verification", "Mobility Platform"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.drivora.customer",
      githubUrl: null,
      highlights: [
        "Published Android app on Google Play Store with real-time driver dispatching.",
        "OTP-secured trips and background-verified driver assignment system.",
        "Real-time GPS ride tracking with shareable web links for family safety."
      ]
    },
    {
      id: "project-drivora-web",
      title: "Drivora — Mobility & Driver Hiring Web Portal",
      category: "websites",
      subtitle: "Official web platform for hiring verified personal drivers by the hour, outstation, or monthly contracts.",
      description: "Official web portal and booking platform for Drivora (Delhi NCR), providing service overviews, pricing calculators, driver partner onboarding, corporate commute solutions, and direct web booking.",
      image: "/assets/images/project-drivora-web.svg",
      featured: false,
      tags: ["Web Portal", "Mobility Platform", "Responsive UX", "Pricing Engine", "Lead Generation"],
      liveUrl: "https://drivora.co.in/",
      githubUrl: null,
      highlights: [
        "Interactive hourly and outstation driver fare estimation calculator.",
        "Driver partner onboarding portal with background check verification workflows.",
        "100% mobile-responsive web experience optimized for fast customer conversions."
      ]
    },
    {
      id: "project-crm",
      title: "Enterprise CRM & Business Management Platform",
      category: "crm",
      subtitle: "Full-scale enterprise CRM frontend built with React 19, Redux Toolkit & Vite.",
      description: "A production-grade CRM platform featuring real-time dashboard analytics, customer & employee management, supplier catalogs, purchase orders, task workflows, and JWT authentication. Fully integrated with REST APIs, supporting dynamic PDF invoice generation and Excel report exports.",
      image: "/assets/images/project-crm.svg",
      featured: true,
      tags: ["React 19", "Redux Toolkit", "Vite", "Tailwind CSS", "Recharts", "JWT Auth", "PDF/Excel Export"],
      liveUrl: "https://github.com/Shobha162/CRM-project",
      githubUrl: "https://github.com/Shobha162/CRM-project",
      highlights: [
        "Interactive dashboard analytics with Recharts and Chart.js for revenue, customer trends, and pending orders.",
        "End-to-end modules: Customers, Employees, Suppliers, Purchase Orders, and Task tracker.",
        "Automated client-side PDF document generation (@react-pdf/renderer) and Excel data export (xlsx)."
      ]
    },
    {
      id: "project-sugarbliss",
      title: "Sugarbliss — Artisanal Gift Hampers & Keepsakes",
      category: "ecommerce",
      subtitle: "D2C e-commerce online store for curated luxury gift hampers, bespoke keepsakes, and jewelry.",
      description: "An elegant, mobile-optimized D2C e-commerce storefront for Sugarbliss (Delhi), specializing in artisanal keepsakes, festive gift hampers, handcrafted jewelry, and lifestyle accessories. Features price-tiered gifting, responsive product galleries, and checkout integration.",
      image: "/assets/images/project-sugarbliss.svg",
      featured: true,
      tags: ["E-Commerce Store", "D2C Brand", "Product Showcase", "Cart & Checkout", "Responsive Mobile UX"],
      liveUrl: "https://sugarbliss.com.co/",
      githubUrl: null,
      highlights: [
        "Mobile-first shopping experience with category filtering and budget-tier hamper navigation.",
        "Optimized product gallery with instant cart management and smooth checkout flow.",
        "Clean, modern aesthetic tailored for premium luxury and gifting."
      ]
    },
    {
      id: "project-techsshastra",
      title: "TechsShastra — Technology Media & Insights Portal",
      category: "websites",
      subtitle: "High-traffic digital media portal delivering the latest technology news, reviews, and gadget insights.",
      description: "A modern content portal featuring breaking news, technology reviews, consumer electronics guides, and digital transformation insights. Built with clean semantic markup, fast load times, and responsive article layouts.",
      image: "/assets/images/project-techsshastra.svg",
      featured: false,
      tags: ["Web Portal", "Tech Media", "SEO Optimized", "Content Architecture", "High Performance"],
      liveUrl: "https://techsshastra.com/",
      githubUrl: null,
      highlights: [
        "Content-rich media layout optimized for fast reading and article browsing.",
        "Categorized navigation for smartphones, AI trends, telecom, and consumer tech.",
        "Fully responsive with fast Core Web Vitals and SEO-friendly structure."
      ]
    },
    {
      id: "project-faces",
      title: "Faces By Preeti Sinha — Makeup Studio & Academy",
      category: "websites",
      subtitle: "Luxury bridal makeup artistry, styling studio, and professional training academy portfolio website.",
      description: "Official portfolio and academy website for Preeti Sinha, a celebrity makeup artist and educator based in Delhi NCR. Features bridal lookbooks, event makeup portfolios, masterclass syllabus, and direct appointment scheduling.",
      image: "/assets/images/project-faces.svg",
      featured: false,
      tags: ["Luxury Portfolio", "Bridal Artistry", "Academy Portal", "Appointment Booking", "Mobile Responsive"],
      liveUrl: "https://facesbypreetisinha.com/",
      githubUrl: null,
      highlights: [
        "High-resolution lookbook galleries showcasing HD bridal and reception styling.",
        "Academy masterclass information with direct student inquiry and booking flow.",
        "Polished, elegant gold-and-dark luxury aesthetic with smooth scroll interactions."
      ]
    },
    {
      id: "project-tricity",
      title: "Tricity Engineers — Solar EPC & Clean Energy Portal",
      category: "websites",
      subtitle: "Official solar engineering & clean energy solutions platform for commercial and residential installations.",
      description: "A modern corporate website and inquiry platform for Tricity Engineers (Mohali / Chandigarh), an authorized PM Surya Ghar solar vendor and engineering contractor providing rooftop solar installations, commercial EPC, net metering, and clean energy solutions.",
      image: "/assets/images/project-tricity.svg",
      featured: false,
      tags: ["Corporate Portal", "Solar Energy", "Clean Tech", "Responsive Design", "Lead Generation"],
      liveUrl: "https://tricityengineers.in/",
      githubUrl: null,
      highlights: [
        "Interactive solar savings calculator and project consultation booking workflow.",
        "Comprehensive residential (PM Surya Ghar) and commercial rooftop solar showcase.",
        "100% responsive, high-performance UI built for seamless mobile inquiry conversion."
      ]
    }
  ],

  timelineCategories: [
    { id: "all", name: "All Milestones" },
    { id: "experience", name: "Work Experience" },
    { id: "education", name: "Education" }
  ],

  timeline: [
    {
      id: "exp-1",
      type: "experience",
      role: "Full Stack Engineer",
      company: "Koncept Software Solutions",
      employmentType: "Full-time • Hybrid",
      location: "New Delhi, Delhi, India",
      year: "Jan 2025 – Present",
      duration: "1 yr 11 mos",
      badge: "Current Role",
      description: "As a Full Stack Developer at Koncept Software Solutions, I develop and maintain production-ready web and mobile applications using React.js, JavaScript, Node.js, Express.js, MongoDB, Redux Toolkit, and REST APIs. Architecting and shipping enterprise portals, multi-tenant billing suites, and Google Play applications.",
      skills: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "REST APIs", "Web App Development"]
    },
    {
      id: "exp-2",
      type: "experience",
      role: "Frontend Developer Intern",
      company: "Koncept Software Solutions",
      employmentType: "Internship • Remote",
      location: "New Delhi, Delhi, India",
      year: "Oct 2024 – Jan 2025",
      duration: "4 mos",
      badge: "Internship",
      description: "Completed an intensive frontend development internship focused on React.js application development, reusable component architecture, REST API integration, and responsive pixel-perfect UI development.",
      skills: ["React.js", "JavaScript", "REST APIs", "Reusable Components", "Responsive UI"]
    },
    {
      id: "exp-3",
      type: "experience",
      role: "Marketing & Brand Communications Lead",
      company: "AlgoTipp",
      employmentType: "Freelance • Remote",
      location: "India • Remote",
      year: "Jul 2025 – Apr 2026",
      duration: "10 mos",
      badge: "Freelance",
      description: "Managed social media platforms (Instagram, LinkedIn, Facebook) with data-driven content strategies to increase user engagement, brand communications, and audience growth.",
      skills: ["Brand Communications", "Digital Strategy", "Audience Growth", "Content Strategy"]
    },
    {
      id: "exp-4",
      type: "experience",
      role: "Marketing Manager",
      company: "Koncept Software Solutions",
      employmentType: "Freelance • Remote",
      location: "New Delhi, Delhi, India",
      year: "Aug 2024 – Jan 2025",
      duration: "6 mos",
      badge: "Strategy",
      description: "Led digital marketing initiatives and coordinated with cross-functional technical teams. Worked closely with business stakeholders to understand client and customer requirements.",
      skills: ["Stakeholder Management", "Cross-Functional Teams", "Customer Requirements"]
    },
    {
      id: "exp-5",
      type: "experience",
      role: "Revenue Manager",
      company: "OCPL Tech (Opulentia Cresco Private Limited)",
      employmentType: "Full-time • On-site",
      location: "India",
      year: "Mar 2024 – Aug 2024",
      duration: "6 mos",
      badge: "Operations",
      description: "Headed revenue operations, optimization strategies, and quantitative metric analysis to drive business performance and client growth.",
      skills: ["Problem Solving", "Optimization Strategies", "Revenue Operations", "Analytical Thinking"]
    },
    {
      id: "edu-1",
      type: "education",
      role: "Bachelor of Science - BS, Mathematics (B.Sc PCM, Maths)",
      company: "Kumaun University, Nainital",
      employmentType: "Full-time Degree",
      location: "Nainital, Uttarakhand, India",
      year: "Jul 2016 – Nov 2019",
      duration: "3 yrs 5 mos",
      badge: "Graduated",
      description: "Completed Bachelor of Science specializing in Mathematics, Physics, and Chemistry (PCM). Developed rigorous analytical thinking, mathematical problem solving, quantitative reasoning, and algorithmic logic that powers my software engineering architecture.",
      skills: ["Problem Solving", "Mathematics & Logic", "Analytical Thinking", "Leadership & Communication", "Interpersonal Skills"]
    }
  ],

  contact: {
    heading: "Let's Build Something Amazing Together",
    subtitle: "I am actively open to Full-Time Full Stack Developer roles across Delhi NCR, Gurugram, Noida, and Remote worldwide. Feel free to connect!",
    email: "shobhasharma.dev@gmail.com",
    phone: "+91 (Available on Request)",
    location: "Delhi NCR / New Delhi, India (Open to Remote Worldwide)",
    availability: "Immediate / Notice Period"
  }
};
