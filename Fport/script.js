// ============================================
// ELITE PORTFOLIO - COMPREHENSIVE EFFECTS SYSTEM
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Configuration
  const config = {
    cursorEnabled: true,
    particleEnabled: true,
    rippleEnabled: true,
    parallaxEnabled: true,
    revealEnabled: true,
    animationIntensity: 'high',
    currentTheme: 'cosmos'
  };

  const body = document.body;
  const themeToggle = document.getElementById('quickThemeToggle');
  const scrollProgressBar = document.querySelector('.scroll-progress span');
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const projectModal = document.querySelector('.project-modal');
  const modalCloseButtons = projectModal?.querySelectorAll('[data-close]') ?? [];
  const modalTitle = projectModal?.querySelector('.project-modal__title');
  const modalDesc = projectModal?.querySelector('.project-modal__desc');
  const modalTech = projectModal?.querySelector('.project-modal__tech span');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const certItems = Array.from(document.querySelectorAll('.cert-item'));
  const certPreviewTitle = document.getElementById('certPreviewTitle');
  const certPreviewIssuer = document.getElementById('certPreviewIssuer');
  const certPreviewDesc = document.getElementById('certPreviewDesc');
  const certPreviewTags = document.getElementById('certPreviewTags');
  const certPreviewImage = document.getElementById('certPreviewImage');
  const graphics = document.querySelectorAll('.scroll-graphic');
  const magnetics = document.querySelectorAll('.anim-magnetic');
  const revealItems = Array.from(document.querySelectorAll('[data-anim="reveal"], .reveal, .project-card, .timeline-item, .cert-item'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const themes = ['whiteorange', 'professional', 'creative', 'luxury', 'cyber', 'nature', 'elite', 'cosmos', 'aurora', 'neon', 'midnight', 'sunset'];
  const themeLabels = {
    whiteorange: 'White Orange',
    professional: 'Professional',
    creative: 'Creative',
    luxury: 'Luxury',
    cyber: 'Cyber',
    nature: 'Nature',
    elite: 'Elite',
    cosmos: 'Cosmos',
    aurora: 'Aurora',
    neon: 'Neon',
    midnight: 'Midnight',
    sunset: 'Sunset'
  };

  let currentTheme = 0;

  // ============================================
  // BACKGROUND THEME CHANGER
  // ============================================
  function setTheme(theme) {
    const normalized = themes.includes(theme) ? theme : 'cosmos';
    body.classList.remove(...themes.map((mode) => `theme-${mode}`));
    if (normalized !== 'cosmos') {
      body.classList.add(`theme-${normalized}`);
    }
    if (themeToggle) {
      themeToggle.textContent = `Theme: ${themeLabels[normalized]}`;
    }
    config.currentTheme = normalized;
    localStorage.setItem('portfolioTheme', normalized);
    
    // Update elite menu active state
    document.querySelectorAll('.theme-option').forEach(option => {
      option.classList.remove('active');
      if (option.dataset.theme === normalized) {
        option.classList.add('active');
      }
    });
  }

  function restoreTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem('portfolioTheme');
    } catch (error) {
      saved = null;
    }
    if (saved && themes.includes(saved)) {
      currentTheme = themes.indexOf(saved);
    } else {
      currentTheme = 0;
    }
    setTheme(themes[currentTheme]);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      currentTheme = (currentTheme + 1) % themes.length;
      setTheme(themes[currentTheme]);
    });
  }

  // Elite menu theme options
  document.querySelectorAll('.theme-option').forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.dataset.theme;
      currentTheme = themes.indexOf(theme);
      setTheme(theme);
    });
  });

  restoreTheme();

  // ============================================
  // CUSTOM CURSOR WITH TRAIL
  // ============================================
  let cursorX = window.innerWidth / 2;
  let cursorY = window.innerHeight / 2;
  let ringX = cursorX;
  let ringY = cursorY;
  let cursorRaf = null;
  let lastTrailTime = 0;
  
  const trailElements = [];
  const trailLength = 8;
  
  // Create trail elements
  for (let i = 0; i < trailLength; i++) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.opacity = (1 - i / trailLength) * 0.5;
    trail.style.width = `${8 - i * 0.5}px`;
    trail.style.height = `${8 - i * 0.5}px`;
    document.body.appendChild(trail);
    trailElements.push({ element: trail, x: 0, y: 0 });
  }

  function updateCursor(x, y) {
    if (!cursorDot || !cursorRing) return;
    
    const intensityMultiplier = config.animationIntensity === 'high' ? 1 : 
                                 config.animationIntensity === 'medium' ? 0.7 : 0.4;
    
    cursorDot.style.opacity = '1';
    cursorDot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

    ringX += (x - ringX) * 0.12 * intensityMultiplier;
    ringY += (y - ringY) * 0.12 * intensityMultiplier;
    cursorRing.style.opacity = '1';

    const dx = x - ringX;
    const dy = y - ringY;
    const rotation = Math.max(-10, Math.min(10, (dx - dy) / 18));
    const size = body.classList.contains('cursor-interactive') ? 46 : 30;

    cursorRing.style.width = `${size}px`;
    cursorRing.style.height = `${size}px`;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${rotation}deg)`;
    
    // Update trail elements
    trailElements.forEach((trail, index) => {
      const delay = (index + 1) * 0.05;
      trail.x += (x - trail.x) * (0.15 - delay * 0.01) * intensityMultiplier;
      trail.y += (y - trail.y) * (0.15 - delay * 0.01) * intensityMultiplier;
      trail.element.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%)`;
    });
  }

  function createTrail(x, y) {
    if (prefersReducedMotion || isCoarsePointer || !config.cursorEnabled) return;
    const trail = document.createElement('span');
    trail.className = Math.random() > 0.55 ? 'trail accent' : 'trail';
    trail.style.left = `${x}px`;
    trail.style.top = `${y}px`;
    document.body.appendChild(trail);
    window.setTimeout(() => trail.remove(), 620);
  }

  function animateCursor() {
    cursorRaf = null;
    updateCursor(cursorX, cursorY);
  }

  if (!prefersReducedMotion && !isCoarsePointer && (cursorDot || cursorRing)) {
    document.documentElement.classList.add('cursor-enabled');
    const interactiveSelector = 'a, button, .btn, .project-card, .social-link, .anim-magnetic, .cert-item';

    window.addEventListener('mousemove', (event) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      if (!cursorRaf) cursorRaf = window.requestAnimationFrame(animateCursor);

      const interactive = event.target?.closest?.(interactiveSelector);
      document.body.classList.toggle('cursor-interactive', !!interactive);

      const now = performance.now();
      if (now - lastTrailTime > 80) {
        lastTrailTime = now;
        createTrail(cursorX, cursorY);
      }
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
      trailElements.forEach(t => t.element.style.opacity = '0');
      document.body.classList.remove('cursor-interactive');
    });
  }

  // ============================================
  // PARTICLE EXPLOSION EFFECTS
  // ============================================
  const particlesContainer = document.getElementById('particles-container');
  
  function createParticles(x, y) {
    if (!config.particleEnabled) return;
    
    const particleCount = config.animationIntensity === 'high' ? 20 : 
                         config.animationIntensity === 'medium' ? 12 : 6;
    
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c'];
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      const size = Math.random() * 8 + 4;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = Math.random() * 150 + 50;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      
      particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        --tx: ${tx}px;
        --ty: ${ty}px;
      `;
      
      particlesContainer.appendChild(particle);
      
      setTimeout(() => particle.remove(), 800);
    }
  }

  // ============================================
  // RIPPLE EFFECTS
  // ============================================
  const rippleContainer = document.getElementById('ripple-container');
  
  function createRipple(x, y) {
    if (!config.rippleEnabled) return;
    
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    
    const size = config.animationIntensity === 'high' ? 100 : 
                 config.animationIntensity === 'medium' ? 75 : 50;
    
    ripple.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, rgba(102, 126, 234, 0.4), transparent 70%);
      transform: translate(-50%, -50%);
    `;
    
    rippleContainer.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }

  // Click effects
  document.addEventListener('click', (e) => {
    createParticles(e.clientX, e.clientY);
    createRipple(e.clientX, e.clientY);
  });

  // ============================================
  // SCROLL PROGRESS
  // ============================================
  function updateScrollProgress() {
    if (!scrollProgressBar) return;
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
    scrollProgressBar.style.width = `${progress * 100}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && config.revealEnabled) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => revealObserver.observe(item));

  // ============================================
  // PARALLAX SCROLL EFFECTS
  // ============================================
  function parallaxScroll() {
    if (!config.parallaxEnabled) return;
    
    const offset = window.scrollY;
    const intensityMultiplier = config.animationIntensity === 'high' ? 1 : 
                                 config.animationIntensity === 'medium' ? 0.6 : 0.3;
    
    graphics.forEach((graphic, index) => {
      const intensity = (index + 1) * 0.15 * intensityMultiplier;
      graphic.style.transform = `translate3d(0, ${offset * intensity}px, 0)`;
    });
  }

  window.addEventListener('scroll', parallaxScroll, { passive: true });

  // ============================================
  // MAGNETIC BUTTON EFFECT
  // ============================================
  function applyMagnetic(event) {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    
    const intensityMultiplier = config.animationIntensity === 'high' ? 0.08 : 
                                 config.animationIntensity === 'medium' ? 0.05 : 0.03;
    
    element.style.transform = `translate3d(${x * intensityMultiplier}px, ${y * intensityMultiplier}px, 0)`;
    element.style.setProperty('--mx', `${(event.clientX - rect.left) / rect.width * 100}%`);
    element.style.setProperty('--my', `${(event.clientY - rect.top) / rect.height * 100}%`);
  }

  function resetMagnetic(event) {
    event.currentTarget.style.transform = '';
  }

  magnetics.forEach((element) => {
    element.addEventListener('mousemove', applyMagnetic);
    element.addEventListener('mouseleave', resetMagnetic);
  });

  // ============================================
  // 3D TILT EFFECT FOR CARDS
  // ============================================
  const tiltElements = document.querySelectorAll('.anim-tilt');
  
  tiltElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      const intensityMultiplier = config.animationIntensity === 'high' ? 1 : 
                                   config.animationIntensity === 'medium' ? 0.6 : 0.3;
      
      element.style.transform = `perspective(1000px) rotateX(${rotateX * intensityMultiplier}deg) rotateY(${rotateY * intensityMultiplier}deg)`;
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });

  // ============================================
  // PROJECT MODAL
  // ============================================
  function openProjectModal(card) {
    if (!projectModal || !card) return;
    const title = card.dataset.projectTitle || card.querySelector('h3')?.textContent || 'Selected Project';
    const desc = card.dataset.projectDesc || card.querySelector('p')?.textContent || 'A polished project experience with strong motion and visual hierarchy.';
    const tech = card.dataset.projectTech || 'Web • UI/UX • Motion';
    modalTitle && (modalTitle.textContent = title);
    modalDesc && (modalDesc.textContent = desc);
    modalTech && (modalTech.textContent = tech);
    projectModal.setAttribute('aria-hidden', 'false');
    projectModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.setAttribute('aria-hidden', 'true');
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      // Allow links to work normally
      if (event.target.tagName === 'A' || event.target.closest('a')) {
        return;
      }
      event.preventDefault();
      openProjectModal(card);
    });
  });

  modalCloseButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      closeProjectModal();
    });
  });

  projectModal?.addEventListener('click', (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal?.getAttribute('aria-hidden') === 'false') {
      closeProjectModal();
    }
  });

  // ============================================
  // CERTIFICATE SHOWCASE WITH IMAGES
  // ============================================
  const certificateData = [
    {
      title: '36 Hours Hackathon Certificate',
      issuer: '36 Hours Hackathon',
      desc: 'Participated in an intense 36-hour hackathon, demonstrating innovation, problem-solving skills, and effective teamwork under pressure.',
      tags: 'Innovation • Problem Solving • Teamwork',
      image: '36hrs hackaton.jpg'
    },
    {
      title: 'Gemini AI Certificate',
      issuer: 'Google',
      desc: 'Completed comprehensive training on Google Gemini AI, covering machine learning, natural language processing, and AI applications.',
      tags: 'AI • Machine Learning • NLP',
      image: 'Gemini certificate.jpg'
    },
    {
      title: 'DBMS Certificate',
      issuer: 'Database Management',
      desc: 'Gained practical understanding of Database Management Systems and core concepts related to data modeling and querying.',
      tags: 'SQL • Database Design • Query Optimization',
      image: 'DBMS CERTIFICATE.jpg'
    },
    {
      title: 'Infosys Certificate',
      issuer: 'Infosys',
      desc: 'Completed a structured certification track aligned with professional software and technology fundamentals.',
      tags: 'Technical Training • Professional Development',
      image: 'python fundamentals.jpg'
    },
    {
      title: 'Cyber Security Fundamentals',
      issuer: 'Cyber Security',
      desc: 'Learned essential cybersecurity concepts including basic threat awareness and secure practices.',
      tags: 'Threats • Security • OWASP Basics',
      image: 'cyber certificates.jpg'
    }
  ];

  function updateCertificatePreview(index) {
    const button = certItems[index];
    const data = certificateData[index];
    if (!button || !certPreviewTitle || !certPreviewIssuer || !certPreviewDesc || !certPreviewTags) return;
    
    certItems.forEach((item) => item.setAttribute('aria-selected', 'false'));
    button.setAttribute('aria-selected', 'true');
    
    // Animate transition
    certPreviewTitle.style.opacity = '0';
    certPreviewIssuer.style.opacity = '0';
    certPreviewDesc.style.opacity = '0';
    certPreviewTags.style.opacity = '0';
    if (certPreviewImage) certPreviewImage.style.opacity = '0';
    
    setTimeout(() => {
      certPreviewTitle.textContent = data.title;
      certPreviewIssuer.textContent = data.issuer;
      certPreviewDesc.textContent = data.desc;
      certPreviewTags.textContent = data.tags;
      if (certPreviewImage) certPreviewImage.src = data.image;
      
      certPreviewTitle.style.opacity = '1';
      certPreviewIssuer.style.opacity = '1';
      certPreviewDesc.style.opacity = '1';
      certPreviewTags.style.opacity = '1';
      if (certPreviewImage) certPreviewImage.style.opacity = '1';
    }, 200);
  }

  certItems.forEach((button, index) => {
    button.addEventListener('click', () => updateCertificatePreview(index));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        updateCertificatePreview(index);
      }
    });
  });
  updateCertificatePreview(0);

  // ============================================
  // ELITE MENU
  // ============================================
  const eliteMenuBtn = document.getElementById('eliteMenuBtn');
  const eliteMenuPanel = document.getElementById('eliteMenuPanel');
  const eliteMenuClose = document.getElementById('eliteMenuClose');
  
  eliteMenuBtn.addEventListener('click', () => {
    eliteMenuPanel.setAttribute('aria-hidden', 'false');
  });
  
  eliteMenuClose.addEventListener('click', () => {
    eliteMenuPanel.setAttribute('aria-hidden', 'true');
  });
  
  document.addEventListener('click', (e) => {
    if (!eliteMenuPanel.contains(e.target) && !eliteMenuBtn.contains(e.target)) {
      eliteMenuPanel.setAttribute('aria-hidden', 'true');
    }
  });

  // ============================================
  // ANIMATION INTENSITY
  // ============================================
  document.querySelectorAll('.intensity-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.intensity-option').forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');
      config.animationIntensity = option.dataset.intensity;
      localStorage.setItem('portfolioIntensity', config.animationIntensity);
    });
  });
  
  const savedIntensity = localStorage.getItem('portfolioIntensity');
  if (savedIntensity) {
    config.animationIntensity = savedIntensity;
    document.querySelectorAll('.intensity-option').forEach(opt => {
      opt.classList.remove('active');
      if (opt.dataset.intensity === savedIntensity) {
        opt.classList.add('active');
      }
    });
  }

  // ============================================
  // EFFECT TOGGLES
  // ============================================
  document.getElementById('cursorEffect')?.addEventListener('change', (e) => {
    config.cursorEnabled = e.target.checked;
    document.body.classList.toggle('cursor-enabled', e.target.checked);
  });
  
  document.getElementById('particleEffect')?.addEventListener('change', (e) => {
    config.particleEnabled = e.target.checked;
  });
  
  document.getElementById('rippleEffect')?.addEventListener('change', (e) => {
    config.rippleEnabled = e.target.checked;
  });
  
  document.getElementById('parallaxEffect')?.addEventListener('change', (e) => {
    config.parallaxEnabled = e.target.checked;
    if (!e.target.checked) {
      graphics.forEach(graphic => {
        graphic.style.transform = 'translate3d(0, 0, 0)';
      });
    }
  });
  
  document.getElementById('revealEffect')?.addEventListener('change', (e) => {
    config.revealEnabled = e.target.checked;
    if (!e.target.checked) {
      revealItems.forEach(element => {
        element.classList.add('visible');
      });
    }
  });

  // ============================================
  // NAVIGATION ACTIVE STATE
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  function updateActiveNav() {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  
  // ============================================
  // SMOOTH SCROLL FOR NAV LINKS
  // ============================================
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  console.log('🚀 Elite Portfolio Effects Initialized');
  console.log('🎨 Current Theme:', config.currentTheme);
  console.log('⚡ Animation Intensity:', config.animationIntensity);

  // ============================================
  // FLOATING PARTICLES
  // ============================================
  const floatingParticlesContainer = document.getElementById('floatingParticles');
  
  function createFloatingParticles() {
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';
      
      const size = Math.random() * 10 + 5;
      const left = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = Math.random() * 10 + 10;
      
      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
      `;
      
      floatingParticlesContainer.appendChild(particle);
    }
  }
  
  createFloatingParticles();
});
