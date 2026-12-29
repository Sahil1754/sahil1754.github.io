/**
 * SAHIL SAJJAN PATIL - FUTURISTIC PORTFOLIO ENGINE
 * Vanilla JavaScript (No Frameworks)
 * Features:
 *  - SVG Sprite Auto-Loader (zero-CORS fallback)
 *  - Interactive Constellation Cyber Canvas Background
 *  - Interactive 3D Glowing Cyber Globe (Canvas + Drag to Rotate)
 *  - Dynamic Typing Animation for Hero Subtitle
 *  - Scroll-aware Sticky Navbar & IntersectionObserver Active Tracker
 *  - Mobile Glass Drawer Menu & Keyboard Accessibility
 *  - Skill Filtering with Smooth Transition
 *  - Project Modal & Earthquake Simulation
 *  - Expandable Secondary Projects Showcase
 *  - Resume Preview Modal & Print Support
 *  - One-Click Clipboard Copy with Feedback
 *  - Live Form Validation & Simulated Submission
 *  - Desktop Custom Neon Cursor Follower
 *  - Scroll Reveal Intersection Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initSvgSprite();
  initBackgroundCanvas();
  initCyberGlobe();
  initTypingEffect();
  initNavigation();
  initScrollReveal();
  initSkillFilter();
  initProjectModals();
  initResumeModal();
  initClipboardCopy();
  initContactForm();
  initCursorGlow();
  updateCurrentYear();
});

/* --------------------------------------------------------------------------
   1. SVG SPRITE INLINER (Supports file:// and offline environments)
   -------------------------------------------------------------------------- */
function initSvgSprite() {
  fetch('assets/icons/icons.svg')
    .then(response => {
      if (!response.ok) throw new Error('Network error');
      return response.text();
    })
    .then(svgText => {
      const container = document.getElementById('svg-sprite-container');
      if (container) {
        container.innerHTML = svgText;
      }
    })
    .catch(() => {
      // If running directly from file:// and browser blocks local fetch, the embedded symbols remain safely referenced
      console.info('SVG sprite loaded via direct reference.');
    });
}

/* --------------------------------------------------------------------------
   2. INTERACTIVE CYBER BACKGROUND CANVAS
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 14000), 85);
  const maxDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 130
  };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 1.8 + 0.8;
      // Palette: purple, blue, cyan
      const colors = ['#8b35ff', '#167bff', '#00ffe0', '#ab66ff'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.baseAlpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactivity
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 2;
          this.y -= (dy / dist) * force * 2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.baseAlpha;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#8b35ff';
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE 3D GLOWING CYBER GLOBE
   -------------------------------------------------------------------------- */
function initCyberGlobe() {
  const canvas = document.getElementById('globe-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = canvas.parentElement.clientWidth || 320);
  let height = (canvas.height = canvas.parentElement.clientHeight || 240);

  window.addEventListener('resize', () => {
    if (canvas.parentElement) {
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    }
  });

  const globeRadius = Math.min(width, height) * 0.42;
  const dots = [];
  const rings = 14;
  const dotsPerRing = 26;

  // Generate 3D sphere points
  for (let i = 0; i <= rings; i++) {
    const lat = (Math.PI * i) / rings - Math.PI / 2;
    const r = Math.cos(lat);
    const y = Math.sin(lat);

    for (let j = 0; j < dotsPerRing; j++) {
      const lon = (2 * Math.PI * j) / dotsPerRing;
      const x = r * Math.cos(lon);
      const z = r * Math.sin(lon);
      dots.push({ x, y, z, lat, lon });
    }
  }

  // Location beacon on globe for India
  const indiaNode = {
    lat: 0.35, // ~20 deg N
    lon: 1.35, // ~77 deg E
    pulseRadius: 0
  };

  let rotationX = 0.25;
  let rotationY = 0;
  let isDragging = false;
  let prevMouseX = 0;
  let prevMouseY = 0;
  let velocityY = 0.007;

  const wrapper = canvas.parentElement;

  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - prevMouseX;
    const deltaY = e.clientY - prevMouseY;
    rotationY += deltaX * 0.01;
    rotationX += deltaY * 0.01;
    velocityY = deltaX * 0.001;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch handlers
  wrapper.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - prevMouseX;
    const deltaY = e.touches[0].clientY - prevMouseY;
    rotationY += deltaX * 0.012;
    rotationX += deltaY * 0.012;
    velocityY = deltaX * 0.001;
    prevMouseX = e.touches[0].clientX;
    prevMouseY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  function renderGlobe() {
    ctx.clearRect(0, 0, width, height);

    if (!isDragging) {
      rotationY += velocityY;
      velocityY *= 0.98;
      if (Math.abs(velocityY) < 0.006) velocityY = 0.006;
    }

    const cx = width / 2;
    const cy = height / 2;

    // Ambient globe backdrop glow
    const radial = ctx.createRadialGradient(cx, cy, globeRadius * 0.2, cx, cy, globeRadius * 1.25);
    radial.addColorStop(0, 'rgba(139, 53, 255, 0.22)');
    radial.addColorStop(0.6, 'rgba(22, 123, 255, 0.1)');
    radial.addColorStop(1, 'transparent');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(cx, cy, globeRadius * 1.2, 0, Math.PI * 2);
    ctx.fill();

    // Outer globe sphere boundary
    ctx.beginPath();
    ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(139, 53, 255, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Equatorial Ring
    ctx.beginPath();
    ctx.ellipse(cx, cy, globeRadius, globeRadius * Math.sin(rotationX), 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 255, 224, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Render 3D dots
    const cosX = Math.cos(rotationX);
    const sinX = Math.sin(rotationX);
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);

    dots.forEach((dot) => {
      // Y-axis rotation
      let x1 = dot.x * cosY - dot.z * sinY;
      let z1 = dot.z * cosY + dot.x * sinY;
      let y1 = dot.y;

      // X-axis rotation
      let y2 = y1 * cosX - z1 * sinX;
      let z2 = z1 * cosX + y1 * sinX;
      let x2 = x1;

      // Project onto 2D canvas
      const px = cx + x2 * globeRadius;
      const py = cy + y2 * globeRadius;

      // Only draw forward-facing and boundary points
      const alpha = (z2 + 1) / 2; // 0 to 1
      if (z2 > -0.2) {
        ctx.beginPath();
        const dotRadius = Math.max(0.7, (z2 + 1) * 1.4);
        ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = z2 > 0.4 ? '#00ffe0' : '#8b35ff';
        ctx.globalAlpha = Math.min(1, Math.max(0.12, alpha * 0.9));
        ctx.fill();
      }
    });

    // Render pulsing India location beacon
    const indCosLat = Math.cos(indiaNode.lat);
    const indX0 = indCosLat * Math.cos(indiaNode.lon);
    const indZ0 = indCosLat * Math.sin(indiaNode.lon);
    const indY0 = Math.sin(indiaNode.lat);

    const ix1 = indX0 * cosY - indZ0 * sinY;
    const iz1 = indZ0 * cosY + indX0 * sinY;
    const iy2 = indY0 * cosX - iz1 * sinX;
    const iz2 = iz1 * cosX + indY0 * sinX;
    const ix2 = ix1;

    if (iz2 > -0.1) {
      const ipx = cx + ix2 * globeRadius;
      const ipy = cy + iy2 * globeRadius;

      indiaNode.pulseRadius += 0.35;
      if (indiaNode.pulseRadius > 14) indiaNode.pulseRadius = 0;

      // Outer wave
      ctx.beginPath();
      ctx.arc(ipx, ipy, indiaNode.pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 255, 157, ${1 - indiaNode.pulseRadius / 14})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Solid center dot
      ctx.beginPath();
      ctx.arc(ipx, ipy, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#00ff9d';
      ctx.globalAlpha = 1;
      ctx.fill();

      // Location label
      ctx.font = '10px "Fira Code", monospace';
      ctx.fillStyle = '#00ff9d';
      ctx.fillText('INDIA', ipx + 8, ipy + 3);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(renderGlobe);
  }

  renderGlobe();
}

/* --------------------------------------------------------------------------
   4. DYNAMIC TYPING ANIMATION
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const phrases = [
    'Software Developer | Full-Stack',
    'MCA @ TKIET Warana (69%)',
    'President — MCA Department',
    'SQL Server, MySQL & Database Architect',
    '.NET, C#, Python & Java Developer',
    'Hospital Bed Mgmt & Public Safety Systems'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingSpeed = 35;
    } else {
      charIndex++;
      typingSpeed = 80;
    }

    typingElement.textContent = currentPhrase.substring(0, charIndex);

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before typing new phrase
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   5. NAVIGATION & SCROLL TRACKING
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('main-header');
  const hamburger = document.getElementById('hamburger-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll effect on header
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Drawer toggles
  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Active navigation highlight via IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveNav(id);
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${sectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    drawerLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${sectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.reveal-fade-up, .reveal-fade-left, .reveal-fade-right'
  );

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   7. SKILL CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initSkillFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      skillCards.forEach((card) => {
        const cardCats = card.getAttribute('data-category').split(' ');

        if (category === 'all' || cardCats.includes(category)) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. PROJECT MODALS, CAROUSEL & LIVE DEMO SIMULATION
   -------------------------------------------------------------------------- */
function initProjectModals() {
  const projectModal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalOkBtn = document.getElementById('modal-ok-btn');
  const previewBtns = document.querySelectorAll(
    '.btn-preview-modal, .btn-open-demo, .btn-trigger-live-demo'
  );
  const simTriggerBtn = document.getElementById('sim-trigger-btn');
  
  // Carousel controls
  const prevBtn = document.getElementById('proj-prev-btn');
  const nextBtn = document.getElementById('proj-next-btn');
  const counterSpan = document.getElementById('proj-counter');
  const tabs = document.querySelectorAll('.proj-tab');
  const slideCards = [
    document.getElementById('project-slide-0'),
    document.getElementById('project-slide-1'),
    document.getElementById('project-slide-2'),
    document.getElementById('project-slide-3'),
    document.getElementById('project-slide-4')
  ];

  let currentSlide = 0;
  const totalSlides = slideCards.length;

  function setSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    slideCards.forEach((card, idx) => {
      if (card) {
        if (idx === currentSlide) {
          card.style.display = 'grid';
          card.classList.add('active');
        } else {
          card.style.display = 'none';
          card.classList.remove('active');
        }
      }
    });

    tabs.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === currentSlide);
    });

    if (counterSpan) {
      counterSpan.textContent = `${currentSlide + 1} / ${totalSlides}`;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => setSlide(currentSlide - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => setSlide(currentSlide + 1));
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetSlide = parseInt(tab.getAttribute('data-slide'), 10) || 0;
      setSlide(targetSlide);
    });
  });

  // Project specification dictionary
  const projectsData = {
    aetherdora: {
      badge: 'AI OPERATING ECOSYSTEM',
      title: 'AETHERDORA',
      subtitle: 'FastAPI • Python • React • TypeScript • React Native (Expo) • SQLAlchemy',
      image: 'assets/images/aetherdora-preview.svg',
      repoUrl: 'https://github.com/Sahil1754',
      repoLabel: 'GitHub Profile',
      simLabel: 'AETHER CORE Router:',
      simBtn: 'Simulate Multi-Agent Query',
      simToastAlert: '✦ AETHER CORE: Routing request across Coding & Research agents with local-only privacy policy active...',
      simToastSuccess: '✅ NEXUS SYNC Complete: Response streamed via SSE and synced to desktop & mobile queues.',
      specs: [
        {
          title: 'AETHER CORE Multi-Agent Brain',
          desc: '8 specialized agents (research, coding, planning, knowledge, productivity, science, device, security) with strict tool allowlists, SSE streaming, and privacy-first model routing.'
        },
        {
          title: 'AETHER VOICE & NEXUS SYNC',
          desc: 'Real-time voice state machine with edge-tts synthesis and VAD, paired with WebSocket cross-device sync and persistent offline queues for desktop and mobile.'
        },
        {
          title: 'Identity, Security & Database',
          desc: 'SQLAlchemy 2.x (SQLite WAL / PostgreSQL) with Alembic migrations, Argon2id password hashing, HS256 JWT rotation with replay detection, rate limiting, and audit logs.'
        },
        {
          title: 'Cross-Platform & Automation',
          desc: 'React + TypeScript + Vite dashboard, React Native (Expo SDK 52) mobile app, Windows desktop tray launcher, Docker Compose, and allowlisted device automation with kill switch.'
        }
      ]
    },
    factorymind: {
      badge: 'INDUSTRIAL AI & IIOT PLATFORM',
      title: 'FactoryMind AI',
      subtitle: 'Java 21 Edge Gateway • Python FastAPI • SHAP XAI • Three.js • Flutter',
      image: 'assets/images/factorymind-preview.svg',
      repoUrl: 'https://github.com/Sahil1754/FactoryMind-',
      repoLabel: 'GitHub Repository',
      liveUrl: 'https://sahil1754.github.io/FactoryMind-/',
      simLabel: 'Predictive Fault Engine:',
      simBtn: 'Simulate Bearing Fault Alert',
      simToastAlert: '🏭 FactoryMind AI: BPFO harmonic spike detected at 184 Hz on CNC-04! RUL dropped to 142 hrs.',
      simToastSuccess: '✅ SHAP Diagnostics Ready: Outer-race bearing wear confirmed — maintenance work order queued.',
      specs: [
        {
          title: 'Dual-Language IIoT Architecture',
          desc: 'Pure Java 21 concurrent edge gateway (IndustrialEdgeGateway.java) streams live PLC sensor frames into a Python FastAPI predictive maintenance backend.'
        },
        {
          title: 'ML Diagnostics, SHAP XAI & RUL',
          desc: 'Real-time anomaly scoring, multi-class fault classification (bearing wear, thermal overload, electrical imbalance), SHAP feature impacts, and Remaining Useful Life estimation.'
        },
        {
          title: '3D WebGL Twin & FFT Spectrogram',
          desc: 'Interactive Three.js CNC spindle assembly with hotspot inspection, 60 FPS HTML5 Canvas FFT vibration spectrogram (1X/2X/3X/BPFO), and Web Audio alert synthesis.'
        },
        {
          title: 'Security Gateway, Copilot & Mobile',
          desc: 'Role-based industrial login portal, telemetry-grounded AI Plant Copilot, MTBF/MTTR analytics, work-order dispatch, and Flutter/Riverpod companion app.'
        }
      ]
    },
    hospital: {
      badge: 'ENTERPRISE WINDOWS APP',
      title: 'Hospital Bed Management System',
      subtitle: '.NET Framework • C# • SQL Server Database',
      image: 'assets/images/hospital-bed-preview.svg',
      simLabel: 'Bed Allocation Engine:',
      simBtn: 'Test Real-time Bed Allocation',
      simToastAlert: '🏥 SQL Query Executed: Bed #104 in ICU allocated to Patient #4892. Real-time availability synchronized.',
      simToastSuccess: '✅ Status Updated: Stored procedure sp_UpdateBedOccupancy completed with 0 errors.',
      specs: [
        {
          title: '.NET & C# Architecture',
          desc: 'Developed a robust desktop application using C# and .NET Framework with modular form controls and multi-threaded event handlers.'
        },
        {
          title: 'SQL Server Database Design',
          desc: 'Designed normalized schemas to track bed inventory, patient admissions, discharge timestamps, ward categorizations, and doctor assignments.'
        },
        {
          title: 'Complete CRUD Operations',
          desc: 'Implemented parameterized SQL queries and stored procedures to prevent SQL injection while managing hospital patient records.'
        },
        {
          title: 'Dynamic Occupancy Tracking',
          desc: 'Engineered real-time status filtering (Available, Occupied, Reserved) to eliminate bed allocation bottlenecks and improve emergency efficiency.'
        }
      ]
    },
    animal: {
      badge: 'ANIMAL HEALTHCARE HUB',
      title: 'Animal Helpline Website',
      subtitle: 'HTML5 • CSS3 • Bootstrap • MySQL',
      image: 'assets/images/animal-helpline-preview.svg',
      simLabel: 'Emergency Dispatch Relay:',
      simBtn: 'Dispatch Animal Rescue Van',
      simToastAlert: '🐾 SOS Distress Alert: Injured stray reported at Sector 4! Nearest available vet notified.',
      simToastSuccess: '✅ Mobile Rescue Unit #2 Dispatched: Route calculated and emergency medicine kit reserved.',
      specs: [
        {
          title: 'Responsive Web Interface',
          desc: 'Crafted mobile-first layouts using HTML5, CSS3, and Bootstrap for quick emergency access across all smartphone browsers.'
        },
        {
          title: 'Veterinarian Directory',
          desc: 'Database module linking pet owners and rescuer citizens with licensed veterinary doctors categorized by emergency specialty and clinic zone.'
        },
        {
          title: 'Backend Data Handling',
          desc: 'MySQL database managing doctor credentials, medicine inventories, treatment logs, and volunteer rescue team rosters.'
        },
        {
          title: 'Emergency Contact Management',
          desc: 'Instant 1-click contact mechanism for animal healthcare emergencies, speeding up critical response times for injured animals.'
        }
      ]
    },
    safelink: {
      badge: 'PUBLIC SAFETY & DISASTER OS',
      title: 'SAFELINK: Public Safety Platform',
      subtitle: 'Web Technologies • MySQL • Real-time Telemetry',
      image: 'assets/images/safelink-mini-map.svg',
      simLabel: 'Early Earthquake Warning:',
      simBtn: 'Trigger Demo Earthquake Alert',
      simToastAlert: '⚠️ SAFELINK SIMULATION: Magnitude 6.1 Mwb detected at Lat 16.70° N! Emergency broadcast queued.',
      simToastSuccess: '🚨 SOS Beacon Dispatched: 14 Citizens geo-tagged and nearest rescue units notified.',
      specs: [
        {
          title: 'Seismic Alert Engine',
          desc: 'Monitors seismic sensor feeds via WebSocket telemetry. Automatically computes epicenter, depth, and estimated arrival of S-waves.'
        },
        {
          title: '1-Tap SOS Dispatch',
          desc: 'Geolocates distressed citizens with GPS accuracy, categorizing emergencies (Medical, Structural, Fire) and queuing them for rescue teams.'
        },
        {
          title: 'Citizen Safe Zones',
          desc: 'Interactive vector map routing showing geofenced open grounds, community shelters, and designated medical facilities.'
        },
        {
          title: 'Relational MySQL Backend',
          desc: 'Stores incident reports, earthquake records, emergency contacts, and disaster preparedness safety manuals with fast indexing.'
        }
      ]
    }
  };

  let activeProjectKey = 'aetherdora';

  function populateModal(projKey) {
    const data = projectsData[projKey] || projectsData.aetherdora;
    activeProjectKey = projKey;

    const badgeEl = document.getElementById('modal-project-badge');
    const titleEl = document.getElementById('modal-project-title');
    const subEl = document.getElementById('modal-project-subtitle');
    const imgEl = document.getElementById('modal-preview-image');
    const gridEl = document.getElementById('modal-details-grid');
    const simLabelEl = document.getElementById('modal-sim-label');
    const repoLinkEl = document.getElementById('modal-repo-link');
    const liveLinkEl = document.getElementById('modal-live-link');

    if (badgeEl) badgeEl.textContent = data.badge;
    if (titleEl) titleEl.textContent = data.title;
    if (subEl) subEl.textContent = data.subtitle;
    if (imgEl) {
      imgEl.src = data.image;
      imgEl.alt = data.title;
    }
    if (simLabelEl) simLabelEl.textContent = data.simLabel;
    if (simTriggerBtn) simTriggerBtn.textContent = data.simBtn;

    if (repoLinkEl) {
      repoLinkEl.href = data.repoUrl || 'https://github.com/Sahil1754';
      repoLinkEl.textContent = data.repoLabel || 'GitHub Profile';
    }
    if (liveLinkEl) {
      if (data.liveUrl) {
        liveLinkEl.href = data.liveUrl;
        liveLinkEl.style.display = 'inline-flex';
      } else {
        liveLinkEl.style.display = 'none';
      }
    }

    if (gridEl) {
      gridEl.innerHTML = data.specs
        .map(
          (s) => `
        <div class="modal-spec-card">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      `
        )
        .join('');
    }
  }

  function openProjectModal(projKey) {
    populateModal(projKey || 'hospital');
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-open-demo, .btn-preview-modal');
    if (btn) {
      e.preventDefault();
      const proj = btn.getAttribute('data-project') || 'hospital';
      openProjectModal(proj);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalOkBtn) modalOkBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // Simulated live event trigger inside modal
  if (simTriggerBtn) {
    simTriggerBtn.addEventListener('click', () => {
      const data = projectsData[activeProjectKey] || projectsData.hospital;
      simTriggerBtn.disabled = true;
      simTriggerBtn.textContent = 'Executing Simulation...';

      showToast(data.simToastAlert, 'alert');

      setTimeout(() => {
        showToast(data.simToastSuccess, 'success');
        simTriggerBtn.disabled = false;
        simTriggerBtn.textContent = data.simBtn;
      }, 2000);
    });
  }
}

/* --------------------------------------------------------------------------
   9. RESUME MODAL & PRINT HANDLER
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtn = document.getElementById('open-resume-preview-btn');
  const closeResumeBtn = document.getElementById('resume-modal-close-btn');
  const backdrop = document.getElementById('resume-modal-backdrop');
  const printBtn = document.getElementById('btn-print-resume');

  function openResume() {
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openResumeBtn) openResumeBtn.addEventListener('click', openResume);
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  if (backdrop) backdrop.addEventListener('click', closeResume);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal.classList.contains('open')) {
      closeResume();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* --------------------------------------------------------------------------
   10. ONE-CLICK EMAIL & PHONE CLIPBOARD COPY
   -------------------------------------------------------------------------- */
function initClipboardCopy() {
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailVal = document.getElementById('email-value');
  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const phoneVal = document.getElementById('phone-value');

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg, 'success');
      });
    } else {
      const temp = document.createElement('input');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast(successMsg, 'success');
    }
  }

  if (copyEmailBtn && emailVal) {
    copyEmailBtn.addEventListener('click', () => {
      copyText(emailVal.textContent.trim(), 'Email (sahilpatil1754@gmail.com) copied to clipboard!');
    });
  }

  if (copyPhoneBtn && phoneVal) {
    copyPhoneBtn.addEventListener('click', () => {
      copyText(phoneVal.textContent.trim(), 'Phone number (+91 7387156286) copied to clipboard!');
    });
  }
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM VALIDATION & SUBMISSION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('form-submit-btn');
  const btnSpinner = document.getElementById('btn-spinner');
  const btnText = document.getElementById('btn-submit-text');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function checkField(input, condition) {
    const parent = input.closest('.form-group');
    if (!condition) {
      parent.classList.add('has-error');
      return false;
    } else {
      parent.classList.remove('has-error');
      return true;
    }
  }

  // Clear errors on input
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      input.closest('.form-group').classList.remove('has-error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = checkField(nameInput, nameInput.value.trim().length > 1);
    const isEmailValid = checkField(emailInput, validateEmail(emailInput.value.trim()));
    const isSubjectValid = checkField(subjectInput, subjectInput.value.trim().length > 2);
    const isMsgValid = checkField(messageInput, messageInput.value.trim().length >= 10);

    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMsgValid) {
      showToast('Please correct the highlighted fields before sending.', 'alert');
      return;
    }

    // Simulate sending transmission
    submitBtn.disabled = true;
    btnSpinner.style.display = 'inline-block';
    btnText.textContent = 'Transmitting Message...';

    setTimeout(() => {
      submitBtn.disabled = false;
      btnSpinner.style.display = 'none';
      btnText.textContent = 'Send Message';

      showToast(
        `Thank you ${nameInput.value.trim()}! Your message has been transmitted. Sahil will reply shortly.`,
        'success'
      );

      form.reset();
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   12. TOAST NOTIFICATION UTILITY
   -------------------------------------------------------------------------- */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icon = type === 'success' ? '⚡' : '⚠️';

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Close notification">&times;</button>
  `;

  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });

  container.appendChild(toast);

  setTimeout(() => {
    removeToast(toast);
  }, 4800);

  function removeToast(el) {
    if (el && el.parentElement) {
      el.classList.add('fade-out');
      setTimeout(() => {
        if (el.parentElement) el.parentElement.removeChild(el);
      }, 300);
    }
  }
}

/* --------------------------------------------------------------------------
   13. DESKTOP CUSTOM CURSOR FOLLOWER
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');

  if (!cursorGlow || !cursorDot) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = -100;
  let mouseY = -100;
  let glowX = -100;
  let glowY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderCursor() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;
    requestAnimationFrame(renderCursor);
  }

  renderCursor();

  // Hover scale on interactive elements
  const hoverTargets = document.querySelectorAll(
    'a, button, input, textarea, .skill-card, .stat-card, .channel-card'
  );

  hoverTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => {
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(2)`;
      cursorDot.style.background = '#8b35ff';
      cursorGlow.style.width = '420px';
      cursorGlow.style.height = '420px';
    });

    target.addEventListener('mouseleave', () => {
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(1)`;
      cursorDot.style.background = '#00ffe0';
      cursorGlow.style.width = '320px';
      cursorGlow.style.height = '320px';
    });
  });
}

/* --------------------------------------------------------------------------
   14. CURRENT YEAR IN FOOTER
   -------------------------------------------------------------------------- */
function updateCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
