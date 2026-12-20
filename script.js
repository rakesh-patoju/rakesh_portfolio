(function () {
  'use strict';

  // Configurable links & contact details (replace with live values as needed)
  const CONFIG = {
    resumePdfUrl: 'assets/Rakesh_Patoju_JavaFullStackDeveloper.pdf',
    email: 'rakeshpatoju113@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/rakesh-patoju',
    githubUrl: 'https://github.com/rakesh-patoju',
    phone: '+91 8501941570, +91 9346602484',
  };

  // Set current year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Generate clean fallback SVG portrait data URI if local image file isn't present
  const portraitImg = document.getElementById('hero-portrait-img');
  if (portraitImg) {
    portraitImg.addEventListener('error', function handlePortraitFallback() {
      if (portraitImg.dataset.fallbackApplied) return;
      portraitImg.dataset.fallbackApplied = 'true';
      const fallbackSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 520">
          <defs>
            <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#24211e"/>
              <stop offset="100%" stop-color="#141210"/>
            </linearGradient>
          </defs>
          <!-- Shoulders & Black Shirt -->
          <path d="M40 520 C45 385, 115 335, 210 335 C305 335, 375 385, 380 520 Z" fill="url(#shirtGrad)"/>
          <!-- Collar -->
          <path d="M175 335 L210 392 L245 335" fill="none" stroke="#3a3531" stroke-width="5"/>
          <!-- Neck -->
          <rect x="182" y="280" width="56" height="65" rx="22" fill="#8b5a3c"/>
          <!-- Head / Face -->
          <ellipse cx="210" cy="215" rx="68" ry="82" fill="#9a6544"/>
          <!-- Curly Hair -->
          <g fill="#1c1815">
            <circle cx="152" cy="175" r="24"/>
            <circle cx="165" cy="142" r="27"/>
            <circle cx="198" cy="128" r="29"/>
            <circle cx="234" cy="132" r="28"/>
            <circle cx="264" cy="152" r="25"/>
            <circle cx="274" cy="182" r="21"/>
          </g>
          <!-- Beard & Mustache -->
          <path d="M146 218 C148 278, 178 302, 210 302 C242 302, 272 278, 274 218 C264 236, 250 245, 234 246 C222 246, 216 240, 210 240 C204 240, 198 246, 186 246 C170 245, 156 236, 146 218 Z" fill="#1d1815"/>
          <path d="M184 236 Q210 228 236 236" fill="none" stroke="#1d1815" stroke-width="8" stroke-linecap="round"/>
          <!-- Eyes & Brows -->
          <g fill="#171411">
            <circle cx="185" cy="204" r="5"/>
            <circle cx="235" cy="204" r="5"/>
          </g>
          <path d="M172 190 Q185 184 198 190" fill="none" stroke="#1d1815" stroke-width="4" stroke-linecap="round"/>
          <path d="M222 190 Q235 184 248 190" fill="none" stroke="#1d1815" stroke-width="4" stroke-linecap="round"/>
          <!-- Smartwatch Accent -->
          <rect x="74" y="458" width="44" height="32" rx="8" fill="#171411" stroke="#F47B16" stroke-width="2.5"/>
        </svg>`;
      portraitImg.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(fallbackSvg.trim());
    });
  }

  // ==================== 5. TECHNOLOGY TICKER DATA & RENDER ====================
  const TICKER_TECHS = [
    { name: 'Java', iconHtml: '<i class="devicon-java-plain colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'Spring Boot', iconHtml: '<i class="devicon-spring-original colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'React', iconHtml: '<i class="devicon-react-original colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'AWS', iconHtml: '<i class="devicon-amazonwebservices-plain-wordmark colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'MySQL', iconHtml: '<i class="devicon-mysql-plain colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'PostgreSQL', iconHtml: '<i class="devicon-postgresql-plain colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
    { name: 'Apache Kafka', iconHtml: '<i class="devicon-apachekafka-original colored text-2xl sm:text-3xl" aria-hidden="true"></i>' },
  ];

  const tickerTrack = document.getElementById('tech-ticker-track');
  if (tickerTrack) {
    // Duplicate items twice for seamless infinite translation (-50%)
    const repeatedSet = [...TICKER_TECHS, ...TICKER_TECHS];
    tickerTrack.innerHTML = repeatedSet
      .map(
        (item, idx) => `
          <div class="ticker-item">
            ${item.iconHtml}
            <span>${item.name}</span>
          </div>
          ${idx < repeatedSet.length - 1 ? '<span class="ticker-divider" aria-hidden="true"></span>' : ''}
        `
      )
      .join('');
  }

  // ==================== 7. SKILLS GRID DATA & RENDER (12 TECHS) ====================
  const SKILLS_DATA = [
    { name: 'Java', icon: '<i class="devicon-java-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'Spring Boot', icon: '<i class="devicon-spring-original colored text-3xl" aria-hidden="true"></i>' },
    { name: 'React', icon: '<i class="devicon-react-original colored text-3xl" aria-hidden="true"></i>' },
    { name: 'AWS', icon: '<i class="devicon-amazonwebservices-plain-wordmark colored text-3xl" aria-hidden="true"></i>' },
    { name: 'MySQL', icon: '<i class="devicon-mysql-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'PostgreSQL', icon: '<i class="devicon-postgresql-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'Apache Kafka', icon: '<i class="devicon-apachekafka-original colored text-3xl" aria-hidden="true"></i>' },
    { name: 'Docker', icon: '<i class="devicon-docker-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'Kubernetes', icon: '<i class="devicon-kubernetes-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'GitLab', icon: '<i class="devicon-gitlab-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'MongoDB', icon: '<i class="devicon-mongodb-plain colored text-3xl" aria-hidden="true"></i>' },
    { name: 'Redis', icon: '<i class="devicon-redis-plain colored text-3xl" aria-hidden="true"></i>' },
  ];

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS_DATA.map(
      (skill) => `
        <div class="skill-card tilt-card" tabindex="0" role="group" aria-label="${skill.name}">
          <div class="skill-icon-wrap">${skill.icon}</div>
          <span class="font-nav font-medium text-xs sm:text-sm text-white/90 text-center">${skill.name}</span>
        </div>
      `
    ).join('');
  }

  // ==================== 8. PROJECTS GRID DATA & RENDER ====================
  const PROJECTS_DATA = [
    {
      id: 'cfs-management',
      title: 'CFS Management System',
      domain: 'Logistics',
      stack: 'Java 17, Spring Boot, Kafka',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      alt: 'Container freight terminal with shipping containers and logistics trucks',
      summary: 'Event-driven Container Freight Station platform streamlining gate operations, customs clearance workflows, and real-time container tracking.',
      highlights: [
        'Processed high-throughput container gate and yard events using Apache Kafka.',
        'Built modular REST microservices in Java 17 and Spring Boot with PostgreSQL.',
        'Reduced manual dispatch turnaround and improved yard visibility across terminals.',
      ],
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      domain: 'Healthcare',
      stack: 'Spring Boot',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80',
      alt: 'Clinical healthcare stethoscope and medical workspace',
      summary: 'Digital clinical operations and patient care workflow platform engineered for reliability, role-based access control, and fast appointment coordination.',
      highlights: [
        'Implemented secure Spring Boot backend services with audit-friendly APIs.',
        'Streamlined patient records, scheduling, and care team notifications.',
        'Designed for high availability and clean integration with clinical modules.',
      ],
    },
    {
      id: 'fintech-payment',
      title: 'Fintech Payment System',
      domain: 'FinTech',
      stack: 'Microservices',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
      alt: 'Digital payment transaction on a modern smartphone',
      summary: 'Distributed payment processing and ledger service built with microservices architecture for idempotent transactions, settlement tracking, and resilience.',
      highlights: [
        'Enforced idempotency and transactional consistency across payment services.',
        'Added Redis caching and asynchronous event handling for low-latency checks.',
        'Structured observability and fault tolerance for peak transaction windows.',
      ],
    },
            {
    id: 'scopeawarepilot',
    title: 'ScopeAwarePilot – Role-Based AI Guardrails',
    domain: 'AI / Developer Tools',
    stack: 'Java, Spring Boot, Spring AI, AI Guardrails',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
    alt: 'AI-powered software development assistant',
    summary: 'An intelligent role-aware AI assistant that enforces customized AI guardrails to control responses, technical assistance, and permitted actions based on application user roles.',
    highlights: [
        'Implemented role-based AI guardrails for ADMIN, DEVELOPER, OPERATIONS, and USER roles.',
        'Customized AI responses and allowed questions based on authenticated user permissions.',
        'DEVELOPER: Allows code analysis, debugging, implementation guidance, and issue fixing.',
        'USER: Explains errors, application behavior, and troubleshooting without exposing source code or implementation instructions.',
        'OPERATIONS: Provides operational troubleshooting and application-related guidance.',
        'ADMIN: Provides authorized administrative assistance.',
        'Designed context-aware response restrictions to prevent unauthorized AI actions and information disclosure.'
    ],
    },

    {
    id: 'ctos',
    title: 'CTOS – Container Terminal Operating System',
    domain: 'Logistics',
    stack: 'Java, MySQL, Monolithic Architecture',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=85',
    alt: 'Container terminal yard and shipping containers',
    summary: 'An enterprise logistics application focused on container movement management and yard planning.',
    highlights: [
        'Developed container movement management functionality.',
        'Worked on container tracking and movement workflows.',
        'Implemented yard planning and container allocation logic.',
        'Managed relational data using MySQL.',
        'Gained foundational experience in enterprise Java application development.'
    ],
    },
  ];

  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS_DATA.map(
      (proj, index) => `
        <article class="project-card tilt-card flex flex-col justify-between" data-project-index="${index}" tabindex="0" role="button" aria-label="View details for ${proj.title}">
          <div class="project-card-img-wrap">
            <img src="${proj.image}" alt="${proj.alt}" loading="lazy" />
          </div>
          <div class="p-5 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <h3 class="font-serif font-bold text-lg text-ink truncate">${proj.title}</h3>
              <p class="font-sans text-xs sm:text-sm text-muted mt-1 truncate">
                ${proj.domain} • ${proj.stack}
              </p>
            </div>
            <span class="project-arrow-btn text-ink" aria-hidden="true">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </span>
          </div>
        </article>
      `
    ).join('');
  }

  // ==================== PROJECT MODAL INTERACTIONS ====================
  const projectModal = document.getElementById('project-modal');
  const closeProjectModalBtn = document.getElementById('close-project-modal');
  const projectModalDoneBtn = document.getElementById('project-modal-done');

  function openProjectModal(index) {
    const proj = PROJECTS_DATA[index];
    if (!proj || !projectModal) return;

    document.getElementById('project-modal-domain').textContent = proj.domain;
    document.getElementById('project-modal-title').textContent = proj.title;
    document.getElementById('project-modal-stack').textContent = `Technologies: ${proj.stack}`;
    document.getElementById('project-modal-desc').textContent = proj.summary;

    const imgEl = document.getElementById('project-modal-img');
    imgEl.src = proj.image;
    imgEl.alt = proj.alt;

    const listEl = document.getElementById('project-modal-highlights');
    listEl.innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');

    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (card) {
        openProjectModal(Number(card.dataset.projectIndex));
      }
    });
    projectsGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.project-card');
        if (card) {
          e.preventDefault();
          openProjectModal(Number(card.dataset.projectIndex));
        }
      }
    });
  }

  [closeProjectModalBtn, projectModalDoneBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', closeProjectModal);
  });

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // ==================== RESUME MODAL INTERACTION ====================
  const resumeModal = document.getElementById('resume-modal');
  const viewResumeBtn = document.getElementById('view-resume-btn');
  const closeResumeModalBtn = document.getElementById('close-resume-modal');
  const resumeModalCloseBtn = document.getElementById('resume-modal-close-btn');

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('hidden');
    resumeModal.classList.add('flex');
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add('hidden');
    resumeModal.classList.remove('flex');
  }

  if (viewResumeBtn) viewResumeBtn.addEventListener('click', openResumeModal);
  if (closeResumeModalBtn) closeResumeModalBtn.addEventListener('click', closeResumeModal);
  if (resumeModalCloseBtn) resumeModalCloseBtn.addEventListener('click', closeResumeModal);
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeResumeModal();
      closeMobileDrawer();
    }
  });

  // ==================== MOBILE DRAWER NAVIGATION ====================
  const mobileOpenBtn = document.getElementById('mobile-menu-open');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');

  function openMobileDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      mobileBackdrop.classList.remove('opacity-0');
      mobileDrawer.classList.remove('translate-x-full');
    });
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.classList.add('opacity-0');
    mobileDrawer.classList.add('translate-x-full');
    setTimeout(() => {
      mobileBackdrop.classList.add('hidden');
    }, 280);
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openMobileDrawer);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileDrawer();
    });
  });

  // ==================== SCROLL PROGRESS, ACTIVE NAV & BACK-TO-TOP ====================
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const desktopNavLinks = Array.from(document.querySelectorAll('#site-header .nav-link'));

  function updateScrollUI() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    if (backToTopBtn) {
      if (scrollTop > 420) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-3');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-3');
      }
    }

    // Active section detection
    const offsetTrigger = scrollTop + 180;
    let currentId = 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= offsetTrigger) {
        currentId = sec.id;
      }
    }
    desktopNavLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.navLink === currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================== 3D TILT ON SKILL & PROJECT CARDS ====================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  if (!prefersReducedMotion && !isCoarsePointer) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = x * 10;
        const rotateX = -y * 10;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ==================== GSAP + SCROLLTRIGGER ANIMATIONS ====================
  window.addEventListener('load', () => {
    if (prefersReducedMotion || typeof gsap === 'undefined') return;

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero entrance
    gsap.from('.hero-stagger', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.from('.hero-name-slide', {
      x: -24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      delay: 0.15,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.from('#hero-portrait-img', {
      y: 34,
      opacity: 0,
      duration: 0.9,
      delay: 0.2,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    // Subtle organic blob float & orbital spin
    gsap.to('#hero-orange-blob', {
      y: -10,
      rotation: 2.5,
      duration: 3.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    gsap.to('#orbital-ring-1', {
      rotation: '+=360',
      duration: 38,
      repeat: -1,
      ease: 'none',
    });

    if (typeof ScrollTrigger !== 'undefined') {
      // Skill cards staggered reveal
      gsap.from('.skill-card', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: { amount: 0.45, from: 'start' },
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 80%',
          once: true,
        },
      });

      // Project cards reveal on scroll
      gsap.from('.project-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 80%',
          once: true,
        },
      });

      // Timeline sequential reveal
      gsap.from('.timeline-item', {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 80%',
          once: true,
        },
      });

      // Contact card reveal
      gsap.from('#contact-card', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 84%',
          once: true,
        },
      });
    }
  });
  // ==================== TYPEWRITER ROLE CYCLE ====================
const roleTargetEl = document.getElementById('java-role-typewriter');
if (roleTargetEl) {
  const baseRole = 'Java Full Stack Developer';
  const relatedRoles = [
baseRole,
'Java Backend Developer',
'Java Microservices Developer',
'Spring Boot Developer',
'Java Software Engineer',
'Full Stack Java Engineer',
  ];

  roleTargetEl.textContent = baseRole;

  if (!prefersReducedMotion) {
let roleIndex = 0;
let charIndex = baseRole.length;
let isDeleting = true;

function tickRoleTypewriter() {
  const currentRole = relatedRoles[roleIndex];
  let delay = isDeleting ? 45 : 75;

  if (isDeleting) {
    charIndex = Math.max(0, charIndex - 1);
    roleTargetEl.textContent = currentRole.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % relatedRoles.length;
      delay = 220;
    }
  } else {
    charIndex = Math.min(relatedRoles[roleIndex].length, charIndex + 1);
    roleTargetEl.textContent = relatedRoles[roleIndex].slice(0, charIndex);

    if (charIndex === relatedRoles[roleIndex].length) {
      isDeleting = true;
      // Hold longer on "Java Full Stack Developer", shorter on related roles
      delay = relatedRoles[roleIndex] === baseRole ? 2400 : 1400;
    }
  }

  window.setTimeout(tickRoleTypewriter, delay);
}

// Start after initial hero reveal settles
window.setTimeout(tickRoleTypewriter, 1800);
  }
}

  // ==================== THREE.JS SUBTLE PARTICLES ====================
  window.addEventListener('load', () => {
    if (prefersReducedMotion || typeof THREE === 'undefined') return;

    const canvas = document.getElementById('three-bg-canvas');
    if (!canvas) return;

    let renderer, scene, camera, particles, animationFrameId;
    let isPageVisible = !document.hidden;
    let mouseX = 0;
    let mouseY = 0;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 26;

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const count = 65;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 38;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0xf47b16,
        size: 0.22,
        transparent: true,
        opacity: 0.45,
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      window.addEventListener(
        'mousemove',
        (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );

      window.addEventListener(
        'resize',
        () => {
          if (!renderer || !camera) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        },
        { passive: true }
      );

      function animate() {
        if (!isPageVisible) return;
        animationFrameId = requestAnimationFrame(animate);

        particles.rotation.y += 0.0008;
        particles.rotation.x += 0.0004;
        particles.position.x += (mouseX * 1.2 - particles.position.x) * 0.03;
        particles.position.y += (mouseY * 0.9 - particles.position.y) * 0.03;

        renderer.render(scene, camera);
      }

      document.addEventListener('visibilitychange', () => {
        isPageVisible = !document.hidden;
        if (isPageVisible) {
          animate();
        } else if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      });

      animate();
    } catch (err) {
      // Gracefully skip Three.js if WebGL is unavailable
    }
  });
})();