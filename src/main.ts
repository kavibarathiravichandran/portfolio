import { PROJECTS, ROLES, SKILLS } from './data';
import type { Project, ProjectFilter, SkillFilter, ThemeMode } from './types';

const EMAIL = 'kavibarathi1905@gmail.com';
const THEME_STORAGE_KEY = 'kavi-portfolio-theme';

function byId<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Expected element #${id} to exist in DOM`);
    }
    return element as T;
}

/* -------------------------------------------------------------------------- */
/* Theme Management                                                           */
/* -------------------------------------------------------------------------- */

function initTheme(): void {
    const toggleBtn = byId<HTMLButtonElement>('themeToggle');
    const themeIcon = byId<HTMLSpanElement>('themeIcon');

    const applyTheme = (mode: ThemeMode): void => {
        document.documentElement.setAttribute('data-theme', mode);
        themeIcon.textContent = mode === 'dark' ? '☀️' : '🌙';
        localStorage.setItem(THEME_STORAGE_KEY, mode);
    };

    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved ?? (prefersDark ? 'dark' : 'light'));

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') as ThemeMode;
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
}

/* -------------------------------------------------------------------------- */
/* Typing Role Animation                                                      */
/* -------------------------------------------------------------------------- */

function initRoleTyper(): void {
    const target = byId<HTMLSpanElement>('typedRole');
    let roleIndex = 0;
    let charIndex = ROLES[0].length;
    let isDeleting = true;

    const tick = (): void => {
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

/* -------------------------------------------------------------------------- */
/* Navigation & Scroll Progress                                               */
/* -------------------------------------------------------------------------- */

function initNavigation(): void {
    const navLinks = byId<HTMLUListElement>('navLinks');
    const menuToggle = byId<HTMLButtonElement>('menuToggle');
    const progressBar = byId<HTMLDivElement>('scrollProgress');
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link'));
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    const updateScrollUI = (): void => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${progress}%`;

        let activeId = sections[0]?.id ?? 'home';
        for (const section of sections) {
            if (scrollTop >= section.offsetTop - 130) {
                activeId = section.id;
            }
        }

        links.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${activeId}`);
        });
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
}

/* -------------------------------------------------------------------------- */
/* Skills & Projects Rendering                                                */
/* -------------------------------------------------------------------------- */

function renderSkills(filter: SkillFilter): void {
    const grid = byId<HTMLDivElement>('skillsGrid');
    const items = filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

    grid.innerHTML = items
        .map(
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
        )
        .join('');
}

function renderProjects(filter: ProjectFilter, onSelect: (project: Project) => void): void {
    const grid = byId<HTMLDivElement>('projectsGrid');
    const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = items
        .map(
            (project) => `
        <article class="project-card">
            <div>
                <p class="project-category">${project.category}</p>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.summary}</p>
                <div class="project-tech">
                    ${project.technologies.map((tech) => `<span class="tech-chip">${tech}</span>`).join('')}
                </div>
            </div>
            <div class="project-actions">
                <button type="button" class="link-btn" data-project-id="${project.id}">
                    View Details &rarr;
                </button>
            </div>
        </article>`
        )
        .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-project-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const project = PROJECTS.find((p) => p.id === btn.dataset.projectId);
            if (project) {
                onSelect(project);
            }
        });
    });
}

function setupFilterBar<T extends string>(containerId: string, onChange: (filter: T) => void): void {
    const container = byId<HTMLDivElement>(containerId);
    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('.filter-btn'));

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            onChange((btn.dataset.filter ?? 'all') as T);
        });
    });
}

/* -------------------------------------------------------------------------- */
/* Modal, Contact & Toast                                                     */
/* -------------------------------------------------------------------------- */

function showToast(message: string): void {
    const toast = byId<HTMLDivElement>('toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function initModal(): (project: Project) => void {
    const backdrop = byId<HTMLDivElement>('projectModal');
    const closeBtn = byId<HTMLButtonElement>('modalClose');
    const categoryEl = byId<HTMLParagraphElement>('modalCategory');
    const titleEl = byId<HTMLHeadingElement>('modalTitle');
    const descEl = byId<HTMLParagraphElement>('modalDescription');
    const techEl = byId<HTMLDivElement>('modalTech');

    const close = (): void => backdrop.classList.remove('open');

    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) close();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close();
    });

    return (project: Project): void => {
        categoryEl.textContent = project.category;
        titleEl.textContent = project.title;
        descEl.textContent = project.details;
        techEl.innerHTML = project.technologies.map((t) => `<span class="tech-chip">${t}</span>`).join('');
        backdrop.classList.add('open');
    };
}

function initContact(): void {
    const copyBtn = byId<HTMLButtonElement>('copyEmailBtn');
    const form = byId<HTMLFormElement>('contactForm');
    const feedback = byId<HTMLParagraphElement>('formFeedback');

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            showToast('Email copied to clipboard!');
        } catch {
            showToast(`Email: ${EMAIL}`);
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = byId<HTMLInputElement>('contactName').value.trim();
        const email = byId<HTMLInputElement>('contactEmail').value.trim();
        const message = byId<HTMLTextAreaElement>('contactMessage').value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (name.length < 2) {
            feedback.textContent = 'Please enter your name (at least 2 characters).';
            feedback.className = 'form-feedback error';
            return;
        }
        if (!emailPattern.test(email)) {
            feedback.textContent = 'Please enter a valid email address.';
            feedback.className = 'form-feedback error';
            return;
        }
        if (message.length < 10) {
            feedback.textContent = 'Please write a message of at least 10 characters.';
            feedback.className = 'form-feedback error';
            return;
        }

        feedback.textContent = `Thanks, ${name}! Your message is ready — opening your email client.`;
        feedback.className = 'form-feedback success';
        showToast('Message validated!');
        form.reset();
    });
}

/* -------------------------------------------------------------------------- */
/* Reveal Observer & Bootstrap                                                */
/* -------------------------------------------------------------------------- */

function initReveal(): void {
    const targets = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    byId<HTMLSpanElement>('currentYear').textContent = String(new Date().getFullYear());

    initTheme();
    initRoleTyper();
    initNavigation();
    initReveal();
    initContact();

    const openModal = initModal();
    renderSkills('all');
    renderProjects('all', openModal);

    setupFilterBar<SkillFilter>('skillFilters', renderSkills);
    setupFilterBar<ProjectFilter>('projectFilters', (filter) => renderProjects(filter, openModal));
});
