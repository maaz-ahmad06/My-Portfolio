/**
 * MAAZ AHMAD PORTFOLIO — SCRIPT.JS
 * Motion agency interactions, custom magnetic cursor, preloader,
 * scroll-triggered animations, spotlight cards, project preview modal,
 * contact form validation, and navigation controls.
 */

'use strict';

/* ============================================================
   1. HELPERS & PROJECT DATA
   ============================================================ */

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const PROJECTS_DATA = {
  hopeforward: {
    code: 'PRJ-01',
    badge: 'FEATURED BUILD',
    title: 'HopeForward NGO Website',
    image: 'assets/project-hopeforward.jpg',
    description:
      'A high-impact, responsive non-profit landing page engineered with zero frameworks — featuring scroll-spy navigation, animated fundraising progress meters, masonry gallery layouts, and accessible interactive sections.',
    highlights: [
      'Scroll-triggered donation progress bars powered by IntersectionObserver',
      'Responsive CSS Grid masonry gallery with clean mobile stacking',
      'Smooth anchor scrolling and active section navigation spy',
      'Zero external runtime frameworks for fast initial paint',
    ],
    tags: ['HTML5', 'CSS3 Grid', 'JavaScript', 'IntersectionObserver'],
    github: 'https://github.com/maaz-ahmad06/HopeForward-NGO',
  },
  'frontend-lab': {
    code: 'PRJ-02',
    badge: 'INTERACTIVE LAB',
    title: 'HTML · CSS · JS Showcase',
    image: 'assets/project-frontend-lab.jpg',
    description:
      'A curated suite of front-end builds combining semantic HTML, expressive CSS animations, and modular vanilla JavaScript for dynamic DOM manipulation and interactive user controls.',
    highlights: [
      'Clean event delegation and modular DOM state management',
      'Keyframe motion choreography and responsive micro-interactions',
      'Practical UI components including sliders, toggles, and validators',
      'Organized file architecture designed for maintainability',
    ],
    tags: ['HTML5', 'CSS3 Motion', 'ES6+ JavaScript', 'DOM API'],
    github: 'https://github.com/maaz-ahmad06/HTML-CSS-JS',
  },
  'responsive-ui': {
    code: 'PRJ-03',
    badge: 'UI ARCHITECTURE',
    title: 'Responsive UI & CSS Systems',
    image: 'assets/project-responsive-ui.jpg',
    description:
      'Multi-device responsive templates and modern UI kits built with Bootstrap, Tailwind CSS, and adaptive CSS Grid systems — crafted for rapid prototyping and seamless breakpoint scaling.',
    highlights: [
      'Mobile-first layouts engineered across phone, tablet, and desktop',
      'Reusable component patterns using Bootstrap and utility-first CSS',
      'Consistent typography scales using fluid CSS clamp() tokens',
      'Cross-browser tested spacing and accessible contrast ratios',
    ],
    tags: ['Responsive Design', 'Bootstrap', 'Tailwind CSS', 'UI Systems'],
    github: 'https://github.com/maaz-ahmad06/Tailwind-CSS',
  },
  'backend-dev': {
    code: 'PRJ-04',
    badge: 'SERVER & API',
    title: 'Backend & Node.js Foundations',
    image: 'assets/project-backend-dev.jpg',
    description:
      'Server-side web explorations powered by Node.js, Express.js, and EJS templating — implementing structured routing, dynamic template rendering, and foundational backend architecture.',
    highlights: [
      'Express.js modular route handlers and middleware organization',
      'Dynamic server-rendered views using EJS templates',
      'Clean separation of routing, data handling, and view layers',
      'Foundational step toward full-stack MERN architecture',
    ],
    tags: ['Node.js', 'Express.js', 'EJS', 'REST Routing'],
    github: 'https://github.com/maaz-ahmad06/Backend-Development',
  },
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

/* ============================================================
   2. CINEMATIC PRELOADER & HERO ENTRANCE
   ============================================================ */

(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloaderCounter');
  const barEl = document.getElementById('preloaderBar');
  const hero = document.getElementById('home');

  function activateHero() {
    if (hero) hero.classList.add('hero-ready');
    document.body.classList.remove('preloader-active');
  }

  if (!preloader) {
    activateHero();
    return;
  }

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 16) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (counterEl) counterEl.textContent = '100%';
      if (barEl) barEl.style.width = '100%';

      setTimeout(() => {
        preloader.classList.add('hide');
        activateHero();
      }, 220);
      return;
    }

    if (counterEl) counterEl.textContent = `${String(progress).padStart(2, '0')}%`;
    if (barEl) barEl.style.width = `${progress}%`;
  }, 60);
})();

/* ============================================================
   3. CUSTOM ANIMATED CURSOR (DESKTOP FINE POINTER ONLY)
   ============================================================ */

(function initCustomCursor() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || reducedMotion) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const label = document.getElementById('cursorLabel');
  if (!dot || !ring || !label) return;

  document.body.classList.add('custom-cursor-enabled');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let isVisible = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    if (!isVisible) {
      isVisible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
  });

  document.addEventListener('mouseleave', () => {
    isVisible = false;
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  const interactiveSelector = 'a, button, [data-cursor], .project-media';

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (!target) return;

    ring.classList.add('active');
    const customText = target.getAttribute('data-cursor');
    if (customText) {
      label.textContent = customText;
      ring.classList.add('has-label');
    } else {
      label.textContent = '';
      ring.classList.remove('has-label');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (!target) return;
    ring.classList.remove('active', 'has-label');
    label.textContent = '';
  });
})();

/* ============================================================
   4. SPOTLIGHT HOVER & MAGNETIC BUTTONS & SUBTLE 3D TILT
   ============================================================ */

(function initInteractiveSurfaces() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || reducedMotion) return;

  /* Spotlight radial glow tracking */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  /* Subtle magnetic pull on primary buttons */
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
      el.style.transform = `translate(${relX}px, ${relY}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  /* Subtle 3D tilt on portrait frames */
  document.querySelectorAll('[data-tilt]').forEach((frame) => {
    frame.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });

    frame.addEventListener('mouseleave', () => {
      frame.style.transform = '';
    });
  });
})();

/* ============================================================
   5. HERO TYPING ACCENT & NAVIGATION SCROLL SPY
   ============================================================ */

(function initTypingAccent() {
  const target = document.getElementById('typedAccent');
  if (!target) return;

  const words = [
    '// FRONTEND CRAFTSMAN',
    '// MOTION ENTHUSIAST',
    '// PROBLEM SOLVER',
    '// UI ENGINEER',
  ];

  let wordIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = words[wordIdx];
    if (!deleting) {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1700);
        return;
      }
      setTimeout(tick, 65);
    } else {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 35);
    }
  }

  setTimeout(tick, 900);
})();

(function initNavigationAndProgress() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');
  const journeySection = document.getElementById('journey');
  const journeySpineFill = document.getElementById('journeySpineFill');

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPct}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 420);
    }

    /* Active nav link spy */
    let activeId = '';
    const offset = window.innerHeight * 0.35;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      if (scrollY >= top && scrollY < top + sec.offsetHeight) {
        activeId = sec.id;
      }
    });
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });

    /* Journey timeline spine fill */
    if (journeySection && journeySpineFill) {
      const rect = journeySection.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height * 0.72;
      const progressed = vh * 0.55 - rect.top;
      const pct = Math.max(0, Math.min(100, (progressed / total) * 100));
      journeySpineFill.style.height = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Offset-aware smooth scrolling for anchor links */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 78;
      const y = targetEl.getBoundingClientRect().top + window.scrollY - navH + 8;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   6. RESPONSIVE MOBILE DRAWER
   ============================================================ */

(function initMobileDrawer() {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  if (!hamburger || !drawer) return;

  const links = drawer.querySelectorAll('.mobile-nav-link');

  function setDrawerState(open) {
    hamburger.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  hamburger.addEventListener('click', () => {
    setDrawerState(!drawer.classList.contains('open'));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setDrawerState(false);
    }
  });
})();

/* ============================================================
   7. SCROLL REVEALS, SKILL BARS & METRIC COUNTERS
   ============================================================ */

(function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  /* Animate skill bars when Skills section enters view */
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          skillsSection.querySelectorAll('.skill-bar-fill[data-width]').forEach((bar, index) => {
            setTimeout(() => {
              bar.style.width = `${bar.getAttribute('data-width')}%`;
            }, index * 90);
          });
          skillObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    skillObserver.observe(skillsSection);
  }

  /* Animate number counters in About section */
  const counters = document.querySelectorAll('.counter[data-target]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const duration = 900;
          const start = performance.now();

          function updateCounter(now) {
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  }
})();

/* ============================================================
   8. INTERACTIVE PROJECT PREVIEW MODAL
   ============================================================ */

(function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const closeFooterBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalCode = document.getElementById('modalCode');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalGithubBtn = document.getElementById('modalGithubBtn');

  function openProjectModal(projectKey) {
    const data = PROJECTS_DATA[projectKey];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.alt = `${data.title} preview`;
    modalImg.classList.toggle(
      'project-img--recolor',
      projectKey === 'hopeforward' || projectKey === 'responsive-ui'
    );
    modalBadge.textContent = data.badge;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalGithubBtn.href = data.github;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeProjectModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.project-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  document.querySelectorAll('.project-card .project-media').forEach((media) => {
    media.addEventListener('click', () => {
      const card = media.closest('.project-card');
      if (card) openProjectModal(card.getAttribute('data-project'));
    });
  });

  [backdrop, closeBtn, closeFooterBtn].forEach((el) => {
    if (el) el.addEventListener('click', closeProjectModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });
})();

/* ============================================================
   9. CONTACT COPY & FORM VALIDATION
   ============================================================ */

(function initContactActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard');
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const successBox = document.getElementById('formSuccess');
  const mailtoLink = document.getElementById('mailtoFallbackLink');

  const rules = [
    {
      id: 'name',
      errorId: 'nameError',
      check: (val) => {
        const v = val.trim();
        if (!v) return 'Please enter your name.';
        if (v.length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
    },
    {
      id: 'email',
      errorId: 'emailError',
      check: (val) => {
        const v = val.trim();
        if (!v) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.';
        return '';
      },
    },
    {
      id: 'subject',
      errorId: 'subjectError',
      check: (val) => {
        const v = val.trim();
        if (!v) return 'Please enter a subject.';
        if (v.length < 3) return 'Subject must be at least 3 characters.';
        return '';
      },
    },
    {
      id: 'message',
      errorId: 'messageError',
      check: (val) => {
        const v = val.trim();
        if (!v) return 'Please write a short message.';
        if (v.length < 10) return 'Message must be at least 10 characters.';
        return '';
      },
    },
  ];

  function validateField(rule) {
    const input = document.getElementById(rule.id);
    const errorEl = document.getElementById(rule.errorId);
    if (!input || !errorEl) return true;

    const msg = rule.check(input.value);
    errorEl.textContent = msg;
    input.classList.toggle('error', Boolean(msg));
    input.classList.toggle('valid', !msg && input.value.trim().length > 0);
    return !msg;
  }

  rules.forEach((rule) => {
    const input = document.getElementById(rule.id);
    if (!input) return;
    input.addEventListener('blur', () => validateField(rule));
    input.addEventListener('input', () => {
      const errorEl = document.getElementById(rule.errorId);
      if (errorEl && errorEl.textContent) validateField(rule);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allValid = rules.every((rule) => validateField(rule));
    if (!allValid) {
      showToast('Please check the highlighted fields');
      return;
    }

    const nameVal = document.getElementById('name').value.trim();
    const emailVal = document.getElementById('email').value.trim();
    const subjectVal = document.getElementById('subject').value.trim();
    const messageVal = document.getElementById('message').value.trim();

    if (mailtoLink) {
      const mailBody = `Hi Maaz,\n\nFrom: ${nameVal} (${emailVal})\n\n${messageVal}`;
      mailtoLink.href = `mailto:maaz@email.com?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(mailBody)}`;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
      successBox.classList.add('show');
      showToast('Message sent successfully');
      form.reset();
      rules.forEach((rule) => {
        const input = document.getElementById(rule.id);
        if (input) input.classList.remove('valid', 'error');
      });
    }, 900);
  });
})();

/* ============================================================
   10. FOOTER YEAR
   ============================================================ */

(function setCopyrightYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
