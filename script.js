/* ============================================================
   GANGOUR SWEETS — JavaScript
   Scroll animations, navbar, particles, mobile menu
   ============================================================ */

'use strict';

// ===== NAVBAR SCROLL EFFECT =====
const navbar   = document.getElementById('navbar');
const stickyCta= document.getElementById('stickyCta');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
  stickyCta.classList.toggle('visible', scrolled);
}, { passive: true });


// ===== HAMBURGER MENU =====
const hamburger= document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ===== ACTIVE NAV LINK TRACKING =====
function updateActiveNavLink() {
  const navItems = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    navItems.forEach(item => {
      const sectionId = item.getAttribute('href');
      if (sectionId.startsWith('#')) {
        const section = document.querySelector(sectionId);
        if (section && section.offsetTop <= window.scrollY + 100) {
          current = sectionId;
        }
      }
    });
    
    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === current) {
        item.classList.add('active');
      }
    });
  }, { passive: true });
}
updateActiveNavLink();


// ===== BUTTON RIPPLE EFFECT =====
function addRippleEffect() {
  const buttons = document.querySelectorAll('.nav-cta');
  
  buttons.forEach(button => {
    button.addEventListener('mousedown', (e) => {
      const ripple = button.querySelector('::after') || document.createElement('span');
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
    });
  });
}
addRippleEffect();


// ===== SCROLL REVEAL ANIMATIONS =====
function initReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}
initReveal();


// ===== FLOATING PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = [
    'rgba(232,184,75,0.7)',
    'rgba(232,98,26,0.5)',
    'rgba(247,233,200,0.6)',
    'rgba(201,146,42,0.6)',
    'rgba(244,135,75,0.5)',
  ];

  const count = window.innerWidth < 600 ? 18 : 35;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 5 + 2;
    const left   = Math.random() * 100;
    const dur    = Math.random() * 10 + 7;
    const delay  = Math.random() * 8;
    const color  = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      --dur: ${dur}s;
      --delay: ${delay}s;
    `;

    container.appendChild(p);
  }
}
createParticles();


// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ===== COUNTER ANIMATION (Rating section) =====
function animateCounter(el, target, decimals = 0, suffix = '') {
  const start    = 0;
  const duration = 2000;
  let   startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = start + (target - start) * eased;
    el.textContent = current.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function initCounters() {
  const ratingScore = document.querySelector('.rating-score');
  const ratingCount = document.querySelector('.rating-count');
  if (!ratingScore || !ratingCount) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target === ratingScore) animateCounter(ratingScore, 4.1, 1);
        if (entry.target === ratingCount) animateCounter(ratingCount, 110, 0, '+');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(ratingScore);
  observer.observe(ratingCount);
}
initCounters();


// ===== HERO STATS COUNTER =====
function initHeroCounters() {
  const statNums = document.querySelectorAll('.hero .stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el   = entry.target;
        const text = el.textContent.trim();

        if (text.includes('4.1')) {
          animateCounter(el, 4.1, 1, '★');
        } else if (text.includes('110')) {
          animateCounter(el, 110, 0, '+');
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
}
initHeroCounters();


// ===== SERVICES COLOR SWAP ANIMATION (CLICK-BASED) =====
function initServicesColorSwap() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  if (!serviceCards.length) return;
  
  serviceCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.service-btn')) return;
      if (card.classList.contains('color-swap')) return;
      
      card.classList.add('color-swap');
      const otherCard = Array.from(serviceCards).find(c => c !== card);
      
      setTimeout(() => {
        card.classList.toggle('featured');
        otherCard.classList.toggle('featured');
        
        const updateCardStyles = (cardEl) => {
          const isFeatured = cardEl.classList.contains('featured');
          const headings = cardEl.querySelectorAll('h3, p');
          const btn = cardEl.querySelector('.service-btn');
          
          if (isFeatured) {
            headings.forEach(heading => heading.style.color = 'var(--white)');
            if (btn) {
              btn.style.background = 'rgba(255,255,255,0.2)';
              btn.style.borderColor = 'rgba(255,255,255,0.5)';
              btn.style.color = 'var(--white)';
            }
          } else {
            headings.forEach(heading => heading.style.color = '');
            if (btn) {
              btn.style.background = '';
              btn.style.borderColor = '';
              btn.style.color = '';
            }
          }
        };
        
        updateCardStyles(card);
        updateCardStyles(otherCard);
        
        card.classList.remove('color-swap');
        otherCard.classList.remove('color-swap');
      }, 2500);
    });
  });
}
initServicesColorSwap();


// ===== GALLERY LIGHTBOX (simple) =====
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    display: none; position: fixed; inset: 0; z-index: 9999;
    background: rgba(20,8,2,0.92); backdrop-filter: blur(12px);
    cursor: zoom-out; align-items: center; justify-content: center;
    padding: 20px;
  `;
  const img = document.createElement('img');
  img.style.cssText = `
    max-width: 92vw; max-height: 88vh; object-fit: contain;
    border-radius: 16px; box-shadow: 0 20px 80px rgba(0,0,0,0.6);
    animation: lightboxIn 0.3s ease;
  `;

  // Close button
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  closeBtn.style.cssText = `
    position: fixed; top: 20px; right: 24px; background: rgba(255,255,255,0.15);
    border: none; color: white; font-size: 1.4rem; width: 44px; height: 44px;
    border-radius: 50%; cursor: pointer; z-index: 10000; line-height: 44px;
    text-align: center; transition: background 0.3s;
  `;
  closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,0.3)');
  closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,0.15)');

  // Add style for animation
  const style = document.createElement('style');
  style.textContent = `@keyframes lightboxIn { from { opacity:0; transform: scale(0.88); } to { opacity:1; transform: scale(1); } }`;
  document.head.appendChild(style);

  overlay.appendChild(img);
  document.body.appendChild(overlay);
  document.body.appendChild(closeBtn);
  closeBtn.style.display = 'none';

  function open(src, alt) {
    img.src = src.replace(/w=\d+/, 'w=1200');
    img.alt = alt || '';
    overlay.style.display = 'flex';
    closeBtn.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.style.display = 'none';
    closeBtn.style.display = 'none';
    document.body.style.overflow = '';
    img.src = '';
  }

  items.forEach(item => {
    const itemImg = item.querySelector('img');
    const label   = item.querySelector('.gallery-hover');
    if (itemImg) {
      item.style.cursor = 'zoom-in';
      item.addEventListener('click', () => open(itemImg.src, label ? label.textContent : ''));
    }
  });

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
initGallery();


// ===== SWEET CARD TILT EFFECT =====
function initTilt() {
  const cards = document.querySelectorAll('.sweet-card');
  if (window.matchMedia('(hover: none)').matches) return; // skip on touch

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotX   = (y - cy) / cy * -6;
      const rotY   = (x - cx) / cx * 6;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-10px) scale(1.01)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
initTilt();


// ===== PARALLAX HERO FLOATS =====
function initParallax() {
  const floats = document.querySelectorAll('.hero-floats span');
  if (!floats.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    floats.forEach((span, i) => {
      const speed = 0.05 + (i % 3) * 0.03;
      span.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}
initParallax();


// ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  if (!sections.length || !navItems.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sTop = section.offsetTop - 100;
      if (window.scrollY >= sTop) current = section.getAttribute('id');
    });

    navItems.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = navbar.classList.contains('scrolled')
          ? 'var(--saffron)'
          : 'var(--gold-light)';
      }
    });
  }, { passive: true });
}
initActiveNav();


// ===== OPENING HOURS STATUS =====
function updateHoursStatus() {
  const now    = new Date();
  const hours  = now.getHours();
  const mins   = now.getMinutes();
  const total  = hours * 60 + mins;
  const open   = 8  * 60 + 30;   // 8:30 AM
  const close  = 22 * 60 + 0;    // 10:00 PM
  const isOpen = total >= open && total < close;

  // Add live badge to hours section
  const hoursDisplays = document.querySelectorAll('.hours-display');
  hoursDisplays.forEach(el => {
    const existing = el.parentNode.querySelector('.live-status');
    if (!existing) {
      const badge = document.createElement('div');
      badge.className = 'live-status';
      badge.style.cssText = `
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 0.78rem; font-weight: 700; letter-spacing: 0.05em;
        padding: 4px 12px; border-radius: 50px; margin-top: 10px;
        background: ${isOpen ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)'};
        color: ${isOpen ? '#16a34a' : '#dc2626'};
        border: 1px solid ${isOpen ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'};
      `;
      badge.innerHTML = `
        <span style="width:6px;height:6px;border-radius:50%;background:${isOpen ? '#22c55e' : '#ef4444'};
          display:inline-block;${isOpen ? 'animation: pulse-dot 2s infinite' : ''}"></span>
        ${isOpen ? 'Open Now' : 'Closed Now'}
      `;
      el.insertAdjacentElement('afterend', badge);
    }
  });

  // Pulse animation for live dot
  const pulseStyle = document.createElement('style');
  pulseStyle.textContent = `
    @keyframes pulse-dot {
      0%, 100% { transform: scale(1); opacity: 1; }
      50%       { transform: scale(1.4); opacity: 0.7; }
    }
  `;
  document.head.appendChild(pulseStyle);
}
updateHoursStatus();


// ===== LAZY LOAD IMAGES POLYFILL =====
if ('loading' in HTMLImageElement.prototype === false) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        imgObserver.unobserve(img);
      }
    });
  });
  images.forEach(img => imgObserver.observe(img));
}


// ===== PAGE LOAD ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});


// ===== TOUCH RIPPLE ON BUTTONS =====
document.querySelectorAll('.btn, .service-btn, .contact-action').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute; width:${size}px; height:${size}px; border-radius:50%;
      background: rgba(255,255,255,0.3); pointer-events:none;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
      transform: scale(0); animation: rippleAnim 0.6s ease-out forwards;
    `;
    if (getComputedStyle(this).position === 'static') {
      this.style.position = 'relative';
    }
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Ripple animation style
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


console.log('%c🪔 Gangour Sweets — Barbil, Odisha', 
  'color:#E8621A;font-size:14px;font-weight:bold;padding:6px;');
console.log('%cCrafting sweet experiences since years', 
  'color:#C9922A;font-size:12px;');
