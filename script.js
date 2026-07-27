/**
 * MAAZ AHMAD PORTFOLIO — SCRIPT.JS
 * Features: Typing animation, scroll reveal, skill bars,
 * mobile nav, active nav links, form validation, back-to-top
 */

'use strict';

/* ============================================================
   1. UTILITY HELPERS
   ============================================================ */

/**
 * Debounce — limits how often a function fires on rapid events
 * @param {Function} fn
 * @param {number} delay ms
 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/* ============================================================
   2. NAVBAR — scroll style + active link tracking
   ============================================================ */

(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  /* Add scrolled class for glass effect */
  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveLink();
  }

  /* Highlight nav link whose section is in viewport */
  function highlightActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - (window.innerHeight * 0.4);
      const sectionBottom = sectionTop + section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', debounce(onScroll, 10));
  onScroll(); // run once on load
})();

/* ============================================================
   3. MOBILE HAMBURGER MENU
   ============================================================ */

(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navItems  = navLinks.querySelectorAll('.nav-link');

  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  /* Close on nav link click */
  navItems.forEach(link => link.addEventListener('click', closeMenu));

  /* Close on outside click */
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  /* Close on Escape key */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });
})();


/* ============================================================
   4. TYPING ANIMATION — hero section
   ============================================================ */

(function initTypingAnimation() {
  const typedEl = document.getElementById('typedText');
  if (!typedEl) return;

  const phrases = [
    'BS Software Engineer',
    'Aspiring MERN Developer',
    'Frontend Developer',
    'Problem Solver',
    'Lifelong Learner',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  const TYPE_SPEED   = 80;   // ms per character typed
  const DELETE_SPEED = 45;   // ms per character deleted
  const PAUSE_END    = 1800; // ms pause after full phrase
  const PAUSE_START  = 300;  // ms pause before typing next

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isPaused) return;

    if (!isDeleting) {
      /* Typing forward */
      typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        /* Full phrase typed — pause then start deleting */
        isPaused = true;
        setTimeout(() => {
          isPaused    = false;
          isDeleting  = true;
          scheduleNext();
        }, PAUSE_END);
        return;
      }
    } else {
      /* Deleting */
      typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        /* Fully deleted — move to next phrase */
        isDeleting  = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        isPaused    = true;
        setTimeout(() => {
          isPaused = false;
          scheduleNext();
        }, PAUSE_START);
        return;
      }
    }

    scheduleNext();
  }

  function scheduleNext() {
    const speed = isDeleting ? DELETE_SPEED : TYPE_SPEED;
    setTimeout(type, speed);
  }

  /* Delay first run slightly so page has settled */
  setTimeout(type, 600);
})();

/* ============================================================
   5. SCROLL REVEAL — animate elements as they enter viewport
   ============================================================ */

(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* Stagger siblings within the same parent */
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll('.reveal:not(.active)')
        );
        const delay = siblings.indexOf(entry.target) * 80;

        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealEls.forEach(el => observer.observe(el));
})();

/* ============================================================
   6. SKILL BARS — animate width when section scrolls into view
   ============================================================ */

(function initSkillBars() {
  const skillSection = document.getElementById('skills');
  if (!skillSection) return;

  let animated = false;

  function animateBars() {
    if (animated) return;
    const fills = skillSection.querySelectorAll('.skill-fill[data-width]');
    fills.forEach(fill => {
      const target = fill.getAttribute('data-width');
      /* Small timeout so CSS transition fires after width:0 is painted */
      setTimeout(() => {
        fill.style.width = target + '%';
      }, 100);
    });
    animated = true;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(skillSection);
})();


/* ============================================================
   7. CONTACT FORM — validation + submission feedback
   ============================================================ */

(function initContactForm() {
  const form       = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  /* Field config: id, label, validation rule */
  const fields = [
    {
      id:      'name',
      errorId: 'nameError',
      validate(val) {
        if (!val.trim())            return 'Name is required.';
        if (val.trim().length < 2)  return 'Name must be at least 2 characters.';
        if (val.trim().length > 60) return 'Name must be under 60 characters.';
        return '';
      },
    },
    {
      id:      'email',
      errorId: 'emailError',
      validate(val) {
        if (!val.trim()) return 'Email address is required.';
        /* RFC-5321 simplified regex */
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val.trim())) return 'Please enter a valid email address.';
        return '';
      },
    },
    {
      id:      'subject',
      errorId: 'subjectError',
      validate(val) {
        if (!val.trim())            return 'Subject is required.';
        if (val.trim().length < 3)  return 'Subject must be at least 3 characters.';
        if (val.trim().length > 100) return 'Subject must be under 100 characters.';
        return '';
      },
    },
    {
      id:      'message',
      errorId: 'messageError',
      validate(val) {
        if (!val.trim())             return 'Message is required.';
        if (val.trim().length < 10)  return 'Message must be at least 10 characters.';
        if (val.trim().length > 1000) return 'Message must be under 1000 characters.';
        return '';
      },
    },
  ];

  /**
   * Show or clear error for a single field
   * @param {object} fieldConfig
   * @param {string} errorMsg  empty string = valid
   */
  function setFieldState(fieldConfig, errorMsg) {
    const input = document.getElementById(fieldConfig.id);
    const error = document.getElementById(fieldConfig.errorId);
    if (!input || !error) return;

    error.textContent = errorMsg;

    if (errorMsg) {
      input.classList.add('error');
      input.classList.remove('success');
    } else if (input.value.trim()) {
      input.classList.remove('error');
      input.classList.add('success');
    }
  }

  /* Live validation on blur */
  fields.forEach(fieldConfig => {
    const input = document.getElementById(fieldConfig.id);
    if (!input) return;

    input.addEventListener('blur', () => {
      const msg = fieldConfig.validate(input.value);
      setFieldState(fieldConfig, msg);
    });

    /* Clear error as user starts typing again */
    input.addEventListener('input', () => {
      const error = document.getElementById(fieldConfig.errorId);
      if (error && error.textContent) {
        const msg = fieldConfig.validate(input.value);
        setFieldState(fieldConfig, msg);
      }
    });
  });

  /* Submit handler */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    /* Validate all fields */
    let isValid = true;
    fields.forEach(fieldConfig => {
      const input = document.getElementById(fieldConfig.id);
      const msg   = fieldConfig.validate(input ? input.value : '');
      setFieldState(fieldConfig, msg);
      if (msg) isValid = false;
    });

    if (!isValid) return;

    /* Simulate sending — replace this with real fetch/EmailJS call */
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending…';
    submitBtn.style.opacity = '0.75';

    setTimeout(() => {
      /* Reset button */
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
      submitBtn.style.opacity = '';

      /* Show success message */
      successMsg.classList.add('show');

      /* Reset form fields and their states */
      form.reset();
      fields.forEach(fieldConfig => {
        const input = document.getElementById(fieldConfig.id);
        if (input) {
          input.classList.remove('success', 'error');
        }
      });

      /* Auto-hide success message after 5 seconds */
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }, 1400);
  });
})();

/* ============================================================
   8. BACK TO TOP BUTTON
   ============================================================ */

(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', debounce(() => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, 100));

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   9. FOOTER YEAR — auto-update copyright
   ============================================================ */

(function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ============================================================
   10. SMOOTH SCROLL — polyfill for anchor links
   ============================================================ */

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72'
      );
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   11. PROJECT CARD TILT — subtle 3-D hover effect (desktop only)
   ============================================================ */

(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; /* skip on touch */

  const cards = document.querySelectorAll('.project-card, .cert-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const midX   = rect.width  / 2;
      const midY   = rect.height / 2;
      const rotateX = ((y - midY) / midY) * -5;
      const rotateY = ((x - midX) / midX) *  5;

      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
})();

/* ============================================================
   12. PRELOADER — hide loading flash on first paint
   ============================================================ */

window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  
  /* Show loader for at least 1.2s so the custom animation is visible and feels realistic */
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('fade-out');
      document.body.classList.remove('preloader-active');
    }

    /* Trigger any reveals already in viewport on first load */
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        setTimeout(() => el.classList.add('active'), 200);
      }
    });
  }, 1200);
});
