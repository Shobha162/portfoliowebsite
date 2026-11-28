/**
 * ====================================================================
 * PORTFOLIO SCRIPT - MAIN LOGIC & INTERACTIONS
 * ====================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initTypewriter();
  renderPortfolioContent();
  initScrollAnimations();
  initInteractions();
});

/* --------------------------------------------------------------------
 * 1. Theme Toggle (Dark & Light Mode)
 * -------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const storedTheme = localStorage.getItem("site-theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const currentTheme = storedTheme || (systemPrefersDark ? "dark" : "light");
  root.setAttribute("data-theme", currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const activeTheme = root.getAttribute("data-theme");
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("site-theme", nextTheme);
      showToast(`Switched to ${nextTheme} mode`);
    });
  }
}

/* --------------------------------------------------------------------
 * 2. Mobile Navigation & Scroll Spy
 * -------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("section[id]");
  const backToTopBtn = document.getElementById("backToTopBtn");

  // Navbar glass shadow on scroll
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.style.opacity = "1";
        backToTopBtn.style.pointerEvents = "auto";
      } else {
        backToTopBtn.style.opacity = "0";
        backToTopBtn.style.pointerEvents = "none";
      }
    }

    // Scroll Spy active navigation highlight
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // Mobile drawer toggle
  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("is-open");
      if (isOpen) {
        mobileDrawer.classList.remove("is-open");
        hamburgerBtn.classList.remove("is-active");
        document.body.style.overflow = "";
      } else {
        mobileDrawer.classList.add("is-open");
        hamburgerBtn.classList.add("is-active");
        document.body.style.overflow = "hidden";
      }
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        hamburgerBtn.classList.remove("is-active");
        document.body.style.overflow = "";
      });
    });
  }

  // Smooth Back to Top
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------
 * 3. Typewriter Role Animation
 * -------------------------------------------------------------------- */
function initTypewriter() {
  const targetElement = document.getElementById("typewriterTarget");
  if (!targetElement || typeof portfolioData === "undefined") return;

  const roles = portfolioData.personal.roles || ["Full Stack Developer"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseEnd = 1600;

  function typeTick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      targetElement.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      targetElement.textContent = currentRole.substring(0, charIndex);
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeTick, speed);
  }

  typeTick();
}

/* --------------------------------------------------------------------
 * 4. Render Dynamic Content from data.js
 * -------------------------------------------------------------------- */
function renderPortfolioContent() {
  if (typeof portfolioData === "undefined") return;

  // Personal Info
  const p = portfolioData.personal;
  setText("heroName", p.name);
  setText("navName", p.name);
  setText("heroSubtitle", p.subtitle);
  setText("footerName", p.name);

  // Avatar Image with fallback
  const avatarEl = document.getElementById("aboutAvatarImg");
  if (avatarEl && p.avatarUrl) {
    avatarEl.src = p.avatarUrl;
    avatarEl.onerror = () => {
      avatarEl.src = p.fallbackAvatarUrl || "assets/images/profile-placeholder.svg";
    };
  }

  // Social Links
  setupSocialLink("githubLink", p.socialLinks.github);
  setupSocialLink("linkedinLink", p.socialLinks.linkedin);
  setupSocialLink("twitterLink", p.socialLinks.twitter);
  setupSocialLink("emailLink", p.socialLinks.email);
  setupSocialLink("resumeBtn", p.resumeLink);

  // Stats Grid
  renderStats(portfolioData.stats);

  // About Section
  renderAbout(portfolioData.about);

  // Skills Section
  renderSkills(portfolioData.skills);
  setupSkillFilter(portfolioData.skills);

  // Projects Section
  renderProjects(portfolioData.projects);
  setupProjectFilter(portfolioData.projects);

  // Timeline
  renderTimeline(portfolioData.timeline);

  // Contact
  renderContact(portfolioData.contact);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text) el.textContent = text;
}

function setupSocialLink(id, url) {
  const el = document.getElementById(id);
  if (el && url) {
    el.setAttribute("href", url);
    if (url.startsWith("http")) el.setAttribute("target", "_blank");
  }
}

function renderStats(stats) {
  const container = document.getElementById("statsGrid");
  if (!container || !stats) return;

  container.innerHTML = stats
    .map(
      (item) => `
    <div class="stat-card glass-card glow-card reveal-on-scroll">
      <div class="stat-number">${item.number}</div>
      <div class="stat-label">${item.label}</div>
    </div>
  `
    )
    .join("");
}

function renderAbout(about) {
  if (!about) return;

  const introEl = document.getElementById("aboutIntro");
  if (introEl && about.intro) introEl.textContent = about.intro;

  const parasContainer = document.getElementById("aboutParagraphs");
  if (parasContainer && about.paragraphs) {
    parasContainer.innerHTML = about.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
  }

  const infoGrid = document.getElementById("aboutInfoGrid");
  if (infoGrid && about.infoGrid) {
    infoGrid.innerHTML = about.infoGrid
      .map(
        (item) => `
      <div class="info-item">
        <span class="info-label">${item.label}</span>
        <span class="info-value">${item.value}</span>
      </div>
    `
      )
      .join("");
  }

  const valuesContainer = document.getElementById("aboutCoreValues");
  if (valuesContainer && about.coreValues) {
    valuesContainer.innerHTML = about.coreValues
      .map(
        (v) => `
      <div class="value-card">
        <div class="value-card-header">
          <div class="value-card-icon">⚡</div>
          <h4 class="value-card-title">${v.title}</h4>
        </div>
        <p class="value-card-desc">${v.desc}</p>
      </div>
    `
      )
      .join("");
  }
}

function getSkillSvg(name) {
  // Returns clean SVG icon for tech skills
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>`;
}

function renderSkills(skillsList) {
  const container = document.getElementById("skillsGrid");
  if (!container || !skillsList) return;

  container.innerHTML = skillsList
    .map(
      (skill) => `
    <div class="skill-card glow-card reveal-on-scroll" data-category="${skill.category}">
      <div class="skill-icon-wrapper">
        ${getSkillSvg(skill.name)}
      </div>
      <div class="skill-info">
        <div class="skill-name-row">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-badge">${skill.badge || skill.level}</span>
        </div>
        <span class="skill-level-text">${skill.level}</span>
      </div>
    </div>
  `
    )
    .join("");
}

function setupSkillFilter(allSkills) {
  const filterButtons = document.querySelectorAll("#skillsFilter .filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      const filtered =
        category === "all"
          ? allSkills
          : allSkills.filter((s) => s.category === category);
      renderSkills(filtered);
      initScrollAnimations();
    });
  });
}

function renderProjects(projectsList) {
  const container = document.getElementById("projectsGrid");
  if (!container || !projectsList) return;

  container.innerHTML = projectsList
    .map(
      (project) => `
    <article class="project-card glow-card reveal-on-scroll" data-category="${project.category}">
      <div class="project-thumb">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        ${project.featured ? `<span class="project-featured-badge">Featured</span>` : ""}
      </div>
      <div class="project-body">
        <span class="project-category">${project.category}</span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.subtitle || project.description}</p>
        <div class="project-tags">
          ${project.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            Live Demo
          </a>
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            GitHub
          </a>
          <button class="project-details-btn" onclick="openProjectModal('${project.id}')">
            Details →
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function setupProjectFilter(allProjects) {
  const filterButtons = document.querySelectorAll("#projectsFilter .filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      const filtered =
        category === "all"
          ? allProjects
          : allProjects.filter((p) => p.category === category);
      renderProjects(filtered);
      initScrollAnimations();
    });
  });
}

function renderTimeline(timelineList) {
  const container = document.getElementById("timelineContainer");
  if (!container || !timelineList) return;

  container.innerHTML = `
    <div class="timeline-line"></div>
    ${timelineList
      .map(
        (item) => `
      <div class="timeline-item reveal-on-scroll">
        <div class="timeline-dot"></div>
        <div class="timeline-card glass-card">
          <div class="timeline-header">
            <h4 class="timeline-role">${item.role}</h4>
            <span class="timeline-badge">${item.badge}</span>
          </div>
          <div class="timeline-meta">
            <span>${item.company}</span> • <span>${item.year}</span>
          </div>
          <p class="timeline-desc">${item.description}</p>
        </div>
      </div>
    `
      )
      .join("")}
  `;
}

function renderContact(contact) {
  if (!contact) return;
  setText("contactHeading", contact.heading);
  setText("contactSubtitle", contact.subtitle);
  setText("contactEmailVal", contact.email);
  setText("contactPhoneVal", contact.phone);
  setText("contactLocationVal", contact.location);
}

/* --------------------------------------------------------------------
 * 5. Project Deep Dive Modal
 * -------------------------------------------------------------------- */
window.openProjectModal = function (projectId) {
  if (typeof portfolioData === "undefined") return;
  const project = portfolioData.projects.find((p) => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("projectModalOverlay");
  const modalThumb = document.getElementById("modalThumbImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");
  const modalLive = document.getElementById("modalLiveLink");
  const modalGithub = document.getElementById("modalGithubLink");

  if (modalThumb) modalThumb.src = project.image;
  if (modalTitle) modalTitle.textContent = project.title;
  if (modalSubtitle) modalSubtitle.textContent = project.subtitle || "";
  if (modalDesc) modalDesc.textContent = project.description;

  if (modalHighlights && project.highlights) {
    modalHighlights.innerHTML = project.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
  }

  if (modalTags && project.tags) {
    modalTags.innerHTML = project.tags
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");
  }

  if (modalLive) modalLive.href = project.liveUrl;
  if (modalGithub) modalGithub.href = project.githubUrl;

  modalOverlay.classList.add("is-open");
  document.body.style.overflow = "hidden";
};

window.closeProjectModal = function () {
  const modalOverlay = document.getElementById("projectModalOverlay");
  if (modalOverlay) {
    modalOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }
};

/* --------------------------------------------------------------------
 * 6. Scroll Animations with IntersectionObserver
 * -------------------------------------------------------------------- */
function initScrollAnimations() {
  const targets = document.querySelectorAll(".reveal-on-scroll:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------
 * 7. Copy to Clipboard, Form Submission, & Toast
 * -------------------------------------------------------------------- */
function initInteractions() {
  // Modal close when clicking outside
  const modalOverlay = document.getElementById("projectModalOverlay");
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeProjectModal();
    });
  }

  // Copy Email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn && typeof portfolioData !== "undefined") {
    copyEmailBtn.addEventListener("click", () => {
      const email = portfolioData.personal.email;
      navigator.clipboard.writeText(email).then(() => {
        showToast("Email copied to clipboard!");
      });
    });
  }

  // Contact form handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        showToast("Thank you! Your message was sent successfully.");
      }, 900);
    });
  }
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast toast-success toast-animate";
  toast.innerHTML = `
    <span>✓</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
