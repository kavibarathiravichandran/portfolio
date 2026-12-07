"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/data.ts
  var ROLES, SKILLS, PROJECTS;
  var init_data = __esm({
    "src/data.ts"() {
      "use strict";
      ROLES = [
        "Computer Science Student",
        "Frontend & TypeScript Developer",
        "Problem Solver in C & Java",
        "Web Design Enthusiast"
      ];
      SKILLS = [
        {
          name: "HTML5",
          category: "frontend",
          level: 90,
          description: "Semantic markup, accessibility landmarks, and SEO-friendly structure."
        },
        {
          name: "CSS3",
          category: "frontend",
          level: 85,
          description: "Responsive Flexbox/Grid layouts, custom properties, and smooth animations."
        },
        {
          name: "TypeScript",
          category: "languages",
          level: 78,
          description: "Static typing, interfaces, and modular architecture for reliable web apps."
        },
        {
          name: "JavaScript",
          category: "languages",
          level: 82,
          description: "DOM manipulation, async programming, and interactive browser features."
        },
        {
          name: "C Programming",
          category: "languages",
          level: 80,
          description: "Memory fundamentals, pointers, data structures, and algorithmic logic."
        },
        {
          name: "Java",
          category: "languages",
          level: 76,
          description: "Object-oriented programming, collections, and structured problem solving."
        },
        {
          name: "Git & VS Code",
          category: "tools",
          level: 75,
          description: "Version control workflows, debugging, and modern developer tooling."
        }
      ];
      PROJECTS = [
        {
          id: "portfolio-website",
          title: "Developer Portfolio",
          category: "web",
          summary: "A responsive personal portfolio built with semantic HTML5, modern CSS3, and TypeScript.",
          details: "Designed and engineered a multi-theme portfolio featuring typed data models, interactive category filters, scroll-reveal animations, and client-side form validation.",
          technologies: ["HTML5", "CSS3", "TypeScript"],
          featured: true
        },
        {
          id: "photo-gallery",
          title: "Interactive Photo Gallery",
          category: "web",
          summary: "A clean, responsive photo gallery website with CSS Grid layout and lightbox preview.",
          details: "Built an adaptive grid gallery using CSS Grid and Flexbox with smooth hover transitions, responsive breakpoints, and keyboard-accessible image previews.",
          technologies: ["HTML5", "CSS3", "JavaScript"]
        },
        {
          id: "student-management",
          title: "Student Record System",
          category: "programming",
          summary: "A foundational console project to practice structured programming and data handling.",
          details: "Implemented core CRUD operations, input validation, and sorting algorithms to strengthen fundamentals in C and Java.",
          technologies: ["C", "Java", "Algorithms"]
        }
      ];
    }
  });

  // src/main.ts
  var require_main = __commonJS({
    "src/main.ts"() {
      init_data();
      var EMAIL = "kavibarathi1905@gmail.com";
      var THEME_STORAGE_KEY = "kavi-portfolio-theme";
      function byId(id) {
        const element = document.getElementById(id);
        if (!element) {
          throw new Error(`Expected element #${id} to exist in DOM`);
        }
        return element;
      }
      function initTheme() {
        const toggleBtn = byId("themeToggle");
        const themeIcon = byId("themeIcon");
        const applyTheme = (mode) => {
          document.documentElement.setAttribute("data-theme", mode);
          themeIcon.textContent = mode === "dark" ? "\u2600\uFE0F" : "\u{1F319}";
          localStorage.setItem(THEME_STORAGE_KEY, mode);
        };
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        applyTheme(saved ?? (prefersDark ? "dark" : "light"));
        toggleBtn.addEventListener("click", () => {
          const current = document.documentElement.getAttribute("data-theme");
          applyTheme(current === "dark" ? "light" : "dark");
        });
      }
      function initRoleTyper() {
        const target = byId("typedRole");
        let roleIndex = 0;
        let charIndex = ROLES[0].length;
        let isDeleting = true;
        const tick = () => {
          const currentRole = ROLES[roleIndex];
          if (isDeleting) {
            charIndex--;
            target.textContent = currentRole.slice(0, charIndex);
            if (charIndex === 0) {
              isDeleting = false;
              roleIndex = (roleIndex + 1) % ROLES.length;
              window.setTimeout(tick, 400);
              return;
            }
            window.setTimeout(tick, 40);
            return;
          }
          charIndex++;
          target.textContent = currentRole.slice(0, charIndex);
          if (charIndex === currentRole.length) {
            isDeleting = true;
            window.setTimeout(tick, 1800);
            return;
          }
          window.setTimeout(tick, 70);
        };
        window.setTimeout(tick, 1800);
      }
      function initNavigation() {
        const navLinks = byId("navLinks");
        const menuToggle = byId("menuToggle");
        const progressBar = byId("scrollProgress");
        const links = Array.from(document.querySelectorAll(".nav-link"));
        const sections = Array.from(document.querySelectorAll("main section[id]"));
        menuToggle.addEventListener("click", () => {
          const isOpen = navLinks.classList.toggle("open");
          menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
        links.forEach((link) => {
          link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
          });
        });
        const updateScrollUI = () => {
          const scrollTop = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? Math.min(100, scrollTop / docHeight * 100) : 0;
          progressBar.style.width = `${progress}%`;
          let activeId = sections[0]?.id ?? "home";
          for (const section of sections) {
            if (scrollTop >= section.offsetTop - 130) {
              activeId = section.id;
            }
          }
          links.forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${activeId}`);
          });
        };
        window.addEventListener("scroll", updateScrollUI, { passive: true });
        updateScrollUI();
      }
      function renderSkills(filter) {
        const grid = byId("skillsGrid");
        const items = filter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);
        grid.innerHTML = items.map(
          (skill) => `
        <article class="skill-card">
            <div class="skill-top">
                <h3 class="skill-name">${skill.name}</h3>
                <span class="skill-tag">${skill.category}</span>
            </div>
            <div class="skill-bar-track" aria-label="${skill.name} proficiency ${skill.level}%">
                <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
            </div>
            <p class="skill-desc">${skill.description}</p>
        </article>`
        ).join("");
      }
      function renderProjects(filter, onSelect) {
        const grid = byId("projectsGrid");
        const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
        grid.innerHTML = items.map(
          (project) => `
        <article class="project-card">
            <div>
                <p class="project-category">${project.category}</p>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.summary}</p>
                <div class="project-tech">
                    ${project.technologies.map((tech) => `<span class="tech-chip">${tech}</span>`).join("")}
                </div>
            </div>
            <div class="project-actions">
                <button type="button" class="link-btn" data-project-id="${project.id}">
                    View Details &rarr;
                </button>
            </div>
        </article>`
        ).join("");
        grid.querySelectorAll("[data-project-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const project = PROJECTS.find((p) => p.id === btn.dataset.projectId);
            if (project) {
              onSelect(project);
            }
          });
        });
      }
      function setupFilterBar(containerId, onChange) {
        const container = byId(containerId);
        const buttons = Array.from(container.querySelectorAll(".filter-btn"));
        buttons.forEach((btn) => {
          btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            onChange(btn.dataset.filter ?? "all");
          });
        });
      }
      function showToast(message) {
        const toast = byId("toast");
        toast.textContent = message;
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 2600);
      }
      function initModal() {
        const backdrop = byId("projectModal");
        const closeBtn = byId("modalClose");
        const categoryEl = byId("modalCategory");
        const titleEl = byId("modalTitle");
        const descEl = byId("modalDescription");
        const techEl = byId("modalTech");
        const close = () => backdrop.classList.remove("open");
        closeBtn.addEventListener("click", close);
        backdrop.addEventListener("click", (event) => {
          if (event.target === backdrop) close();
        });
        document.addEventListener("keydown", (event) => {
          if (event.key === "Escape") close();
        });
        return (project) => {
          categoryEl.textContent = project.category;
          titleEl.textContent = project.title;
          descEl.textContent = project.details;
          techEl.innerHTML = project.technologies.map((t) => `<span class="tech-chip">${t}</span>`).join("");
          backdrop.classList.add("open");
        };
      }
      function initContact() {
        const copyBtn = byId("copyEmailBtn");
        const form = byId("contactForm");
        const feedback = byId("formFeedback");
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            showToast("Email copied to clipboard!");
          } catch {
            showToast(`Email: ${EMAIL}`);
          }
        });
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          const name = byId("contactName").value.trim();
          const email = byId("contactEmail").value.trim();
          const message = byId("contactMessage").value.trim();
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (name.length < 2) {
            feedback.textContent = "Please enter your name (at least 2 characters).";
            feedback.className = "form-feedback error";
            return;
          }
          if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.className = "form-feedback error";
            return;
          }
          if (message.length < 10) {
            feedback.textContent = "Please write a message of at least 10 characters.";
            feedback.className = "form-feedback error";
            return;
          }
          feedback.textContent = `Thanks, ${name}! Your message is ready \u2014 opening your email client.`;
          feedback.className = "form-feedback success";
          showToast("Message validated!");
          form.reset();
        });
      }
      function initReveal() {
        const targets = document.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window)) {
          targets.forEach((el) => el.classList.add("visible"));
          return;
        }
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        targets.forEach((el) => observer.observe(el));
      }
      document.addEventListener("DOMContentLoaded", () => {
        byId("currentYear").textContent = String((/* @__PURE__ */ new Date()).getFullYear());
        initTheme();
        initRoleTyper();
        initNavigation();
        initReveal();
        initContact();
        const openModal = initModal();
        renderSkills("all");
        renderProjects("all", openModal);
        setupFilterBar("skillFilters", renderSkills);
        setupFilterBar("projectFilters", (filter) => renderProjects(filter, openModal));
      });
    }
  });
  require_main();
})();
