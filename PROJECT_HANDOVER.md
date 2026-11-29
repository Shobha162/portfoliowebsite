# 🚀 Shobha Sharma — Full Stack Developer Portfolio
## Complete Project Handover & Context Document

> **File Location:** `/Users/shobha/Desktop/personal project /PROJECT_HANDOVER.md`  
> **Last Updated:** November 29, 2026  
> **Purpose:** Agar aap new chat shuru karein, toh is file ki details use karke new chat me agent ko turant 100% poora context mil jayega.

---

## 📌 1. Candidate & Developer Identity
* **Name:** Shobha Sharma
* **Role:** **Full Stack Developer** *(Strict Rule: Har jagah sirf "Full Stack Developer", kahin bhi "Frontend Developer" nahi)*
* **Experience:** 2+ Years in Production Software Engineering
* **Current Company:** Koncept Software Solutions — Full Stack Engineer (Full-time: Jan 2025 – Present)
* **Previous Roles:**
  * Frontend Developer Intern @ Koncept Software Solutions (Oct 2024 – Jan 2025)
  * Marketing & Brand Communications Lead @ AlgoTipp (Jul 2025 – Apr 2026)
  * Marketing Manager @ Koncept Software Solutions (Aug 2024 – Jan 2025)
  * Revenue Manager @ OCPL Tech (Opulentia Cresco Pvt Ltd) (Mar 2024 – Aug 2024)
* **Education:** Bachelor of Science (B.Sc) - Mathematics (PCM), Kumaun University, Nainital (Jul 2016 – Nov 2019)
* **GitHub Profile:** [https://github.com/Shobha162](https://github.com/Shobha162)
* **GitHub Repository:** [https://github.com/Shobha162/portfoliowebsite](https://github.com/Shobha162/portfoliowebsite)
* **LinkedIn Profile:** [https://www.linkedin.com/in/shobha-sharma3/](https://www.linkedin.com/in/shobha-sharma3/)
* **Email:** siyurawal100@gmail.com
* **Primary Tech Stack:** React 19, React Router v7 (Multi-Route SPA), Redux Toolkit, Node.js, Express.js, MongoDB, RESTful APIs, Tailwind CSS, JavaScript (ES6+), Vite.

---

## 🌐 2. Live Projects & Apps (All 10 Real Products)
All projects are categorized and rendered dynamically via `src/data/portfolioData.js`:

1. **LegalPapersIndia Web Portal**
   * Category: Websites
   * Live Link: `https://www.legalpapersindia.in/`
   * Stack: React.js, Node.js, Express, Razorpay, PDF Generation
   * GitHub: `null` *(Client Project)*

2. **Legal Papers India Android App**
   * Category: Apps
   * Live Link: `https://play.google.com/store/apps/details?id=com.legalpapers.india&hl=en_US`
   * Stack: React Native, Android SDK, REST APIs, Google Play Services
   * GitHub: `null` *(Client Project)*

3. **Neeraj Books Billing Portal**
   * Category: CRM & ERP
   * Live Link: `https://billing.neerajbooks.com/`
   * Stack: React.js, Redux Toolkit, Node.js, PostgreSQL, Invoicing Engine
   * GitHub: `null` *(Client Project)*

4. **Drivora Customer Android App**
   * Category: Apps
   * Live Link: `https://play.google.com/store/apps/details?id=com.drivora.customer`
   * Stack: React Native, Google Maps API, WebSockets, Payment Gateway
   * GitHub: `null` *(Client Project)*

5. **Drivora Mobility Web Portal**
   * Category: Websites
   * Live Link: `https://drivora.co.in/`
   * Stack: React.js, Tailwind CSS, REST APIs, Fleet Tracking
   * GitHub: `null` *(Client Project)*

6. **Enterprise CRM Platform**
   * Category: CRM & ERP
   * Live Link: `https://github.com/Shobha162/CRM-project`
   * GitHub Repo: `https://github.com/Shobha162/CRM-project`
   * Stack: React 19, Node.js, Express, MongoDB, JWT Auth

7. **Sugarbliss D2C Store**
   * Category: E-Commerce
   * Live Link: `https://sugarbliss.com.co/`
   * Stack: React.js, Shopify Storefront API, Tailwind CSS, Razorpay
   * GitHub: `null` *(Client Project)*

8. **TechsShastra Media Portal**
   * Category: Websites
   * Live Link: `https://techsshastra.com/`
   * Stack: React.js, Headless CMS, SEO Optimization, Dynamic News Feed
   * GitHub: `null` *(Client Project)*

9. **Faces By Preeti Sinha**
   * Category: Websites
   * Live Link: `https://facesbypreetisinha.com/`
   * Stack: React.js, Tailwind CSS, Booking System, Gallery Grid
   * GitHub: `null` *(Client Project)*

10. **Tricity Engineers**
    * Category: Websites
    * Live Link: `https://tricityengineers.in/`
    * Stack: React.js, Responsive CSS, Contact Form, Service Architecture
    * GitHub: `null` *(Client Project)*

> **UI Rule:** Client projects me `githubUrl: null` set hai, isliye unke cards par sirf "Live Demo" button dikhta hai, GitHub button automatically hide rehta hai.

---

## 🎨 3. UI Design & Custom Features
1. **Default Light Mode:**
   * Website default me **Light Mode** me khulti hai (`<html lang="en" data-theme="light">` in `index.html`).
   * `src/App.jsx` uses `localStorage.getItem('portfolio-theme') || 'light'`.
   * Navbar me Sun/Moon toggle button se smooth dark mode switch hota hai.
2. **Branded Favicon:**
   * Tab Favicon: `public/favicon.svg` (vector `</>` with gradient) aur `public/favicon.ico`.
   * `index.html` me properly linked hai.
3. **Hero Section:**
   * Raw code terminal hata kar **Glassmorphic Full Stack Developer Showcase Card** lagaya gaya hai.
   * Shobha Sharma ka avatar, 2+ Yrs production metrics, 10+ live projects, 40+ REST APIs, aur core tech chips showcase hote hain.
4. **Icons:**
   * Custom inline SVG icons (`GithubIcon`, `LinkedinIcon` in `src/components/Icons.jsx`) safely handle karte hain Lucide React ke version differences ko.

---

## 📁 4. Project File Structure
```
/Users/shobha/Desktop/personal project /
├── index.html                   # Entry HTML (data-theme="light", favicon links, meta tags)
├── vite.config.js               # Vite 8 config (Port 5173)
├── package.json                 # React 19, Lucide React, Vite
├── public/
│   ├── _redirects               # Cloudflare Pages SPA rewrite rule (/* /index.html 200)
│   ├── favicon.svg              # Branded gradient </> favicon
│   ├── favicon.ico              # Standard fallback ICO favicon
│   └── assets/images/           # High quality SVG mockups for all 10 projects
├── src/
│   ├── App.jsx                  # Root App, Theme state & React Router routes
│   ├── main.jsx                 # React root mount with BrowserRouter
│   ├── pages/                   # Dedicated SPA Route Pages
│   │   ├── HomePage.jsx         # / (Hero, Stats, Featured Work, Toolkit, CTAs)
│   │   ├── AboutPage.jsx        # /about (Bio, PCM Math foundation, Koncept exp)
│   │   ├── SkillsPage.jsx       # /skills (Filterable skill matrix & engineering standards)
│   │   ├── ProjectsPage.jsx     # /projects (10 projects, category tabs, modal popup)
│   │   ├── ExperiencePage.jsx   # /experience (Career & Education timeline)
│   │   ├── ContactPage.jsx      # /contact (Direct connect form & channels)
│   │   └── NotFoundPage.jsx     # 404 fallback page
│   ├── components/
│   │   ├── ScrollToTop.jsx      # Auto scroll to top on route change
│   │   ├── Navbar.jsx           # NavLink-based active route navigation & theme toggle
│   │   ├── Hero.jsx             # Headline, typewriter, showcase card, Link CTAs
│   │   ├── Stats.jsx            # Highlight statistics
│   │   ├── About.jsx            # Bio, PCM Math degree, Koncept Solutions card
│   │   ├── Skills.jsx           # Frontend, Backend, Database, Tools filter tabs
│   │   ├── Projects.jsx         # 10 projects with category filters
│   │   ├── ProjectModal.jsx     # Deep dive popup for each project
│   │   ├── Timeline.jsx         # Real Experience & Education history
│   │   ├── Contact.jsx          # Interactive contact form
│   │   ├── Footer.jsx           # Clean footer with quick route links
│   │   ├── Toast.jsx            # Toast notifications
│   │   └── Icons.jsx            # Branded SVGs (GitHub, LinkedIn)
│   └── styles/
│       ├── style.css            # Master styles (Dark & Light theme CSS variables, glassmorphism)
│       └── animations.css       # Smooth float, glow, pulse keyframe animations
├── dist/                        # Production build folder (READY TO DEPLOY)
├── dist.zip                     # Zipped production bundle
└── PROJECT_HANDOVER.md          # THIS MASTER HANDOVER FILE
```

---

## ☁️ 5. Deployment & Cloudflare Status
* **Hosting Platform:** Cloudflare Pages
* **Cloudflare Project Name:** `shobhaportfolio`
* **Live URL:** [https://shobhaportfolio.pages.dev](https://shobhaportfolio.pages.dev)
* **Cloudflare Dashboard URL:** [dash.cloudflare.com/743dc20fe6dcafa9474e2ef99e3243f5/pages/view/shobhaportfolio](https://dash.cloudflare.com/743dc20fe6dcafa9474e2ef99e3243f5/pages/view/shobhaportfolio)

### Why live URL previously showed old version:
Jab user ne second time direct folder upload kiya, Cloudflare ne use **"Preview Deployment"** bana diya tha. Isliye production domain (`shobhaportfolio.pages.dev`) purana build serve kar raha tha.

### Solution / Next Steps:
1. Cloudflare Dashboard me jakar naye deployment ke aage `...` click karke **"Promote to production"** select karein.
2. **OR (Best Permanent Fix):** Code ko GitHub par push karke Cloudflare ko Git se connect kar dein taaki har commit par website automatically 10 second me bina drag-drop ke update ho jaye!

---

## 📋 6. Copy-Paste Message For New Chat
Jab aap **New Chat** open karein, toh bas ye copy karke bhej dijiye:

```text
Maine apne portfolio project ki saari details aur code context file me save kar rakha hai. 
Kripya is file ko read karke wahan se continue karein:
File Path: /Users/shobha/Desktop/personal project /PROJECT_HANDOVER.md

Mera project React.js (Vite) me bana hai aur local build dist/ me ready hai.
```
