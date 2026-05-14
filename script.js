/* ===========================
   SCROLL PROGRESS BAR
   =========================== */
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}

/* ===========================
   NAVBAR: scrolled state + active link
   =========================== */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ===========================
   HAMBURGER MENU
   =========================== */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ===========================
   DARK MODE TOGGLE
   =========================== */
const darkToggle = document.getElementById('darkToggle');
const toggleIcon = document.getElementById('toggleIcon');
const html       = document.documentElement;

// Respect system preference on first load
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initTheme = savedTheme || (prefersDark ? 'dark' : 'light');
html.setAttribute('data-theme', initTheme);
toggleIcon.className = initTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

darkToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  toggleIcon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
});

/* ===========================
   REVEAL ON SCROLL (IntersectionObserver)
   =========================== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ===========================
   SKILL BAR ANIMATION
   =========================== */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width  = target.getAttribute('data-width');
      // Small delay so the reveal animation plays first
      setTimeout(() => { target.style.width = width + '%'; }, 300);
      skillObserver.unobserve(target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(el => skillObserver.observe(el));

/* ===========================
   HOBBY CARD DESCRIPTIONS
   =========================== */
const hobbyCards = document.querySelectorAll('.hobby-card');

function resetHobbyDescriptions() {
  hobbyCards.forEach(card => {
    card.classList.remove('active');
    const description = card.querySelector('.hobby-description');
    if (description) description.classList.remove('visible');
  });
}

function resetAchievementImages() {
  achievementCards.forEach(card => {
    card.classList.remove('active');
    const image = card.querySelector('.achievement-image');
    if (image) image.classList.remove('visible');
  });
}

hobbyCards.forEach(card => {
  const description = card.querySelector('.hobby-description');

  card.addEventListener('click', () => {
    const isActive = card.classList.contains('active');

    resetHobbyDescriptions();

    if (!isActive) {
      card.classList.add('active');
      if (description) description.classList.add('visible');
    }
  });
});

const achievementCards = document.querySelectorAll('.achievement-card');

achievementCards.forEach(card => {
  const image = card.querySelector('.achievement-image');

  card.addEventListener('click', () => {
    const isActive = card.classList.contains('active');

    resetAchievementImages();

    if (!isActive) {
      card.classList.add('active');
      if (image) image.classList.add('visible');
    }
  });
});

/* ===========================
   PORTFOLIO FILTER
   =========================== */
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      if (match) {
        card.classList.remove('hidden');
        // Re-trigger reveal for newly shown cards
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), 50);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ===========================
   BACK TO TOP
   =========================== */
const backToTopBtn = document.getElementById('backToTop');

function updateBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===========================
   CONTACT FORM — EmailJS + Messenger
   =========================== */
const contactForm      = document.getElementById('contactForm');
const formSuccess      = document.getElementById('formSuccess');
const sendEmailBtn     = document.getElementById('sendEmail');
const sendMessengerBtn = document.getElementById('sendMessenger');

// ── YOUR DETAILS — fill these in ──────────────────────
const MY_FACEBOOK        = 'sammie.maranan'; 
const EMAILJS_SERVICE_ID  = 'service_cscwq4i';         
const EMAILJS_TEMPLATE_ID = 'template_rtx3wod';        
const EMAILJS_PUBLIC_KEY  = 'DcmrvudwjkPARp5-T';          
// ──────────────────────────────────────────────────────

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

function getFormValues() {
  return {
    name:    document.getElementById('name').value.trim(),
    email:   document.getElementById('email').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim(),
  };
}

function showSuccess(msg, isError = false) {
  formSuccess.textContent = msg;
  formSuccess.style.display = 'block';
  formSuccess.style.color      = isError ? '#c0392b' : '';
  formSuccess.style.background = isError ? '#fdecea' : '';
  formSuccess.style.border     = isError ? '1px solid #f5c6c6' : '';
  setTimeout(() => {
    formSuccess.style.display    = 'none';
    formSuccess.style.color      = '';
    formSuccess.style.background = '';
    formSuccess.style.border     = '';
  }, 5000);
}

function setLoading(btn, text) {
  btn.disabled = true;
  btn.dataset.original = btn.innerHTML;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
}

function resetBtn(btn) {
  btn.disabled = false;
  btn.innerHTML = btn.dataset.original;
}

// ── Send via EmailJS ─────────────────────────────────
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, subject, message } = getFormValues();
  if (!name || !email || !message) {
    showSuccess('⚠️ Please fill in your name, email, and message before sending.', true);
    return;
  }

  setLoading(sendEmailBtn, 'Sending...');

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name:  name,
    from_email: email,
    subject:    subject || 'Portfolio Inquiry',
    message:    message,
  })
  .then(() => {
    resetBtn(sendEmailBtn);
    showSuccess('✅ Email sent successfully! I will get back to you soon.');
    contactForm.reset();
  })
  .catch((err) => {
    console.error('EmailJS error:', err);
    resetBtn(sendEmailBtn);
    showSuccess('❌ Something went wrong. Please try messaging me on Facebook instead.', true);
  });
});

// ── Send via Facebook Messenger ──────────────────────
sendMessengerBtn.addEventListener('click', () => {
  const { name, email, subject, message } = getFormValues();

  if (!name || !email || !message) {
    showSuccess('⚠️ Please fill in your name, email, and message before sending.', true);
    return;
  }

  setLoading(sendMessengerBtn, 'Opening Messenger...');

  const prefilledMsg = encodeURIComponent(
    `Hi Samantha! My name is ${name}.\n\nSubject: ${subject || 'Portfolio Inquiry'}\n\n${message}`
  );

  const messengerURL = `https://m.me/${MY_FACEBOOK}?text=${prefilledMsg}`;

  setTimeout(() => {
    window.open(messengerURL, '_blank');
    resetBtn(sendMessengerBtn);
    showSuccess('✅ Facebook Messenger opened! Your message is pre-filled and ready to send.');
    contactForm.reset();
  }, 1000);
});

/* ===========================
   UNIFIED SCROLL HANDLER
   =========================== */
function onScroll() {
  updateScrollProgress();
  updateNavbar();
  updateActiveLink();
  updateBackToTop();
  resetHobbyDescriptions();
  resetAchievementImages();
}

window.addEventListener('scroll', onScroll, { passive: true });

// Run once on page load
onScroll();