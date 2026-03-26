/**
 * =====================================================
 * PORTFOLIO — script.js
 * Author: Akash Laxman Ullagaddi
 * =====================================================
 */

/* ====================================================
   1. EMAILJS CONFIGURATION
   Delivers messages directly to your email via Gmail APIs.
   To make this work securely without any activation emails:
   1. Create an account at https://www.emailjs.com/
   2. Add a new Email Service (Gmail) -> gives you a Service ID
   3. Create an Email Template -> gives you a Template ID
   4. Get your Public Key from Account Settings (API Keys)
   
   Replace the placeholder strings below with those actual exact keys.
   ==================================================== */
const EMAILJS_PUBLIC_KEY = "BVrz5fmfNDtYL2UFl";
const EMAILJS_SERVICE_ID = "service_07frp9s";
const EMAILJS_TEMPLATE_ID = "template_1vgop9g";

// Initialize EmailJS immediately (if not just a placeholder)
if (EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY" && typeof emailjs !== "undefined") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}


/* ====================================================
   2. LOADING SCREEN
   ==================================================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 1200);
  }

  // Load CMS data from localStorage on page load
  loadCMSData();

  // Initialize all features
  initParticles();
  initScrollReveal();
  initSkillBars();
  initFooterYear();
  initCustomCursor();
});

/* ====================================================
   0. CUSTOM CURSOR
   ==================================================== */
function initCustomCursor() {
  console.log("Custom Cursor Initializing...");
  const cursor = document.querySelector(".custom-cursor");
  const follower = document.querySelector(".cursor-follower");
  if (!cursor || !follower) {
    console.warn("Custom Cursor elements not found in DOM!");
    return;
  }
  console.log("Custom Cursor Active.");

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate position for the dot
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  // Smooth follow for the larger circle
  function followMouse() {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;
    
    follower.style.left = `${posX}px`;
    follower.style.top = `${posY}px`;
    
    requestAnimationFrame(followMouse);
  }
  followMouse();

  // Hover states
  const interactables = "a, button, .btn, .social-link, .nav-link, .skill-card, .project-card, .work-exp-item";
  document.querySelectorAll(interactables).forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
      follower.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
      follower.classList.remove("hover");
    });
  });
}

/* ====================================================
   3. PARTICLE BACKGROUND
   ==================================================== */
function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);

  const NUM = Math.min(Math.floor((W * H) / 12000), 90);
  const particles = [];

  // Colours matching purple/cyan theme
  const colours = ["rgba(108,99,255,", "rgba(168,85,247,", "rgba(6,182,212,"];

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 2.5 + 0.6;
      this.sp = Math.random() * 0.4 + 0.15;
      this.dx = (Math.random() - 0.5) * 0.4;
      this.op = Math.random() * 0.55 + 0.15;
      this.col = colours[Math.floor(Math.random() * colours.length)];
    }
    update() {
      this.y -= this.sp;
      this.x += this.dx;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col + this.op + ")";
      ctx.fill();
    }
  }

  for (let i = 0; i < NUM; i++) particles.push(new Particle());

  // Draw connection lines between nearby particles
  function drawLines() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(108,99,255,${0.08 * (1 - dist / maxDist)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

/* ====================================================
   4. NAVBAR — Scroll & Hamburger
   ==================================================== */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLinkEls = document.querySelectorAll(".nav-link[data-section]");

window.addEventListener("scroll", () => {
  // Sticky style
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Highlight active nav link based on scroll position
  updateActiveNav();

  // Back to top
  const btn = document.getElementById("backToTop");
  if (btn) {
    btn.classList.toggle("show", window.scrollY > 400);
  }
});

function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute("id");
  });
  navLinkEls.forEach(link => {
    link.classList.toggle("active", link.dataset.section === current);
  });
}

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
  });
}

// Close mobile nav on link click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  });
});

/* ====================================================
   5. SMOOTH SCROLLING
   ==================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ====================================================
   6. BACK TO TOP
   ==================================================== */
document.getElementById("backToTop")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ====================================================
   7. TYPING ANIMATION
   ==================================================== */
const typedWords = ["Python Developer", "Gen AI Enthusiast", "AI/ML Learner", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById("typedText");

function typeEffect() {
  if (!typedEl) return;
  const word = typedWords[wordIndex];

  if (!isDeleting) {
    typedEl.textContent = word.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === word.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedEl.textContent = word.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typedWords.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 90);
}
typeEffect();

/* ====================================================
   8. SCROLL REVEAL (AOS-like, no library)
   ==================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll("[data-aos]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.aosDelay || "0");
          setTimeout(() => {
            entry.target.classList.add("aos-animate");
          }, delay);
          // Stop observing once animated
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach(el => observer.observe(el));
}

/* ====================================================
   9. SKILL BARS ANIMATION
   ==================================================== */
function initSkillBars() {
  const fills = document.querySelectorAll(".skill-fill");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.dataset.width || "0";
          // Small delay for cascading effect
          setTimeout(() => {
            fill.style.width = width + "%";
          }, 200);
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );
  fills.forEach(fill => observer.observe(fill));
}

/* ====================================================
   10. FOOTER YEAR
   ==================================================== */
function initFooterYear() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ====================================================
   11. CONTACT FORM — FormSubmit AJAX (direct inbox delivery)
   ==================================================== */
// Empty spacing
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default submission
    // Basic validation
    let valid = true;
    const nameField = document.getElementById("contactName");
    const emailField = document.getElementById("contactEmailInput");
    const messageField = document.getElementById("contactMessage");

    // Reset errors
    document.querySelectorAll(".form-error").forEach(el => el.style.display = "none");
    document.querySelectorAll(".form-group").forEach(el => el.classList.remove("invalid"));

    if (!nameField.value.trim() || nameField.value.trim().length < 2) {
      nameField.closest(".form-group").classList.add("invalid");
      document.getElementById("nameError").style.display = "block";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value.trim())) {
      emailField.closest(".form-group").classList.add("invalid");
      document.getElementById("emailError").style.display = "block";
      valid = false;
    }

    if (!messageField.value.trim() || messageField.value.trim().length < 5) {
      messageField.closest(".form-group").classList.add("invalid");
      document.getElementById("messageError").style.display = "block";
      valid = false;
    }

    if (!valid) {
      return;
    }

    // Show loading state
    const submitBtn = document.getElementById("submitBtn");
    const submitText = document.getElementById("submitText");
    const submitSpinner = document.getElementById("submitSpinner");

    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.style.display = "none";
    if (submitSpinner) submitSpinner.style.display = "inline-flex";

    // Send silently via FormSubmit AJAX endpoint
    fetch("https://formsubmit.co/ajax/akashlaxmanullagaddi@gmail.com", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: nameField.value.trim(),
            email: emailField.value.trim(),
            message: messageField.value.trim(),
            _subject: "Portfolio Contact from " + nameField.value.trim()
        })
    })
    .then(response => response.json())
    .then(data => {
        showToast("success", "Message sent successfully! (Check inbox for activation if first time)");
        contactForm.reset();
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.style.display = "inline";
        if (submitSpinner) submitSpinner.style.display = "none";
    })
    .catch(error => {
        showToast("error", "Failed to send message. Please try again later.");
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.style.display = "inline";
        if (submitSpinner) submitSpinner.style.display = "none";
    });
  });

  // Clear field error states as user types
  ["contactName", "contactEmailInput", "contactMessage"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", function () {
      this.closest(".form-group")?.classList.remove("invalid");
    });
  });
}

function showToast(type, msg) {
  const toast = document.getElementById("formToast");
  if (!toast) return;
  toast.className = `form-toast ${type}`;
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 9000);
}

/* ====================================================
   12. CMS — localStorage Data Management
   ==================================================== */

/** Default content — used when no localStorage data exists */
const defaultCMS = {
  heroName: "Hi, I am Akash Laxman Ullagaddi",
  heroIntro: "A passionate Engineering Student and Python Developer specializing in Generative AI and Analytics.",
  profilePhoto: "assets/images/akash_profile.jpg",
  contactEmail: "akashlaxmanullagaddi@gmail.com",
  contactLocation: "Bengaluru, Karnataka, India",
  contactPhone: "Available on request",
  project1Title: "AI Gym Assistant",
  project1Desc: "An AI-powered coaching tool with real-time feedback, workout logging, and persistent user profiles. Built for professional athletes and gym enthusiasts.",
  project1Demo: "",
  project1Github: "https://github.com/AkashLaxman",
  project2Title: "Python Programs",
  project2Desc: "A comprehensive collection of Python scripts and logic puzzles, showcasing basic algorithms, data structures, and automation prototypes.",
  project2Demo: "",
  project2Github: "https://github.com/AkashLaxman",
};

/**
 * Loads and applies CMS data from localStorage to the DOM.
 * Falls back to defaults when no data is saved.
 */
function loadCMSData() {
  // Clean up any stale resume data saved by the old admin panel.
  // This runs once and is harmless on repeat visits.
  try {
    const raw = JSON.parse(localStorage.getItem("portfolioCMS") || "{}");
    if (raw.resumeDataUrl || raw.resumeUrl) {
      delete raw.resumeDataUrl;
      delete raw.resumeUrl;
      localStorage.setItem("portfolioCMS", JSON.stringify(raw));
    }
  } catch (_) { }

  const saved = JSON.parse(localStorage.getItem("portfolioCMS") || "{}");
  const data = Object.assign({}, defaultCMS, saved);

  // Hero
  setText("heroName", data.heroName);
  setText("heroIntro", data.heroIntro);

  // Profile photo
  if (data.profilePhoto) {
    const img = document.getElementById("profilePhoto");
    if (img) img.src = data.profilePhoto;
  }

  // Projects
  setText("project1-title", data.project1Title);
  setText("project1-desc", data.project1Desc);
  setHref("project1-demo", data.project1Demo);
  setHref("project1-github", data.project1Github);

  setText("project2-title", data.project2Title);
  setText("project2-desc", data.project2Desc);
  setHref("project2-demo", data.project2Demo);
  setHref("project2-github", data.project2Github);

  // Contact
  const emailEl = document.getElementById("contactEmail");
  if (emailEl) {
    emailEl.textContent = data.contactEmail;
    emailEl.href = "mailto:" + data.contactEmail;
  }
  setText("contactLocation", data.contactLocation);
  setText("contactPhone", data.contactPhone);

  // Resume links are controlled by the HTML hrefs directly.
  // (localStorage resume overrides removed — admin panel no longer exists.)
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val) el.textContent = val;
}
function setHref(id, val) {
  const el = document.getElementById(id);
  if (el && val) el.href = val;
}

/* ====================================================
   13. EMBEDDED RESUME DOWNLOADER (MOBILE SAFE)
   ==================================================== */
function downloadEmbeddedPDF(e) {
    if (e) e.preventDefault();
    if (typeof pdfBase64Data === 'undefined') {
        alert('Resume data not found. Please try again or refresh.');
        return;
    }
    
    // Decode base64 to Blob
    const byteCharacters = atob(pdfBase64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], {type: 'application/pdf'});
    const url = URL.createObjectURL(blob);
    
    // Create an invisible link to trigger download natively
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'Akash-cv.pdf';
    document.body.appendChild(a);
    a.click();
    
    // Cleanup memory
    setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 1000);
}

const mainResumeBtn = document.getElementById('resumeDownloadBtn');
if (mainResumeBtn) mainResumeBtn.addEventListener('click', downloadEmbeddedPDF);

const sideResumeBtn = document.getElementById('mainResumeDownload');
if (sideResumeBtn) sideResumeBtn.addEventListener('click', downloadEmbeddedPDF);
