'use strict';

// =====================
// Helper function
// =====================
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};

// =====================
// Sidebar toggle
// =====================
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}

// =====================
// Custom Select (Portfolio Filter - Mobile Dropdown)
// =====================
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");

if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

// =====================
// Portfolio Filter Function
// =====================
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  filterItems.forEach(item => {
    if (selectedValue === "all") {
      item.classList.add("active");
    } else if (item.dataset.category === selectedValue) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

// =====================
// Dropdown Select Items (Mobile)
// =====================
selectItems.forEach(item => {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
});

// =====================
// Filter Buttons (Desktop)
// =====================
const filterBtns = document.querySelectorAll("[data-filter-btn]");
let lastClickedBtn = filterBtns[0];

filterBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    filterFunc(selectedValue);
    if (selectValue) selectValue.innerText = this.innerText;
    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

// =====================
// Contact Form Validation
// =====================
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form) {
  formInputs.forEach(input => {
    input.addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });
}

// =====================
// Page Navigation
// =====================
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(link => {
  link.addEventListener("click", function () {
    const targetPage = this.innerText.toLowerCase();
    pages.forEach(page => {
      if (page.dataset.page === targetPage) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }
    });
    navigationLinks.forEach(nav => nav.classList.remove("active"));
    this.classList.add("active");
    window.scrollTo(0, 0);
  });
});

// =====================
// Allow mailto & tel links
// =====================
document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.stopPropagation();
  });
});

// =====================
// Ensure only About page is active on load
// =====================
document.addEventListener("DOMContentLoaded", () => {
  const allPages = document.querySelectorAll("[data-page]");
  allPages.forEach(page => page.classList.remove("active"));
  const aboutPage = document.querySelector('[data-page="about"]');
  if (aboutPage) aboutPage.classList.add("active");
});


// =============================================================
// CASE STUDY OVERLAY
// =============================================================

const projectData = {
  wanderlust: {
    title: "Wanderlust",
    category: "Web Design",
    image: "assets/images/wanderlust.jpg",
    github: "https://github.com/AvishkarChavhan/majorproject",
    live: "https://wanderlust-gv9v.onrender.com/listings",
    overview: "Wanderlust is a full-stack Airbnb-inspired listing platform where users can browse, create, edit, and review property listings. Built with a clean MVC architecture, it handles real-world use cases like authentication, image management, and location mapping.",
    problem: "Travellers struggle to find and list unique local stays in one place. Existing platforms are either too complex for small hosts or lack interactive map-based discovery.",
    solution: "A streamlined listing platform where any user can host or explore stays, complete with map-based search, secure login, and an image-rich listing experience — all in a clean, responsive UI.",
    features: [
      { title: "User Authentication", desc: "Secure signup/login with Passport.js and session management." },
      { title: "CRUD Listings",       desc: "Hosts can create, edit, and delete their property listings with ease." },
      { title: "Interactive Maps",    desc: "Mapbox-powered geocoding shows listing locations on an interactive map." },
      { title: "Image Uploads",       desc: "Cloudinary integration for fast, optimised image storage and delivery." },
      { title: "Review System",       desc: "Guests can leave star ratings and written reviews on any listing." },
    ],
    tech: ["Node.js", "Express", "MongoDB", "EJS", "Mapbox", "Cloudinary", "Passport.js"],
    techIcons: [
      { label: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { label: "Express",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { label: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { label: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { label: "CSS3",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ],
  },

  fixitnow: {
    title: "FixItNow",
    category: "Applications",
    image: "assets/images/fixitnow.jpg",
    github: "https://github.com/AvishkarChavhan/FixItNow",
    live: "#",
    overview: "FixItNow is a home services booking app that connects homeowners with trusted local repair professionals. It features real-time scheduling, live job tracking, and dual dashboards for both customers and service providers.",
    problem: "Finding a reliable local repair professional is time-consuming and unreliable. There's no single platform that lets homeowners book, track, and review local workers in real time.",
    solution: "A two-sided marketplace app where homeowners can browse verified professionals, book services instantly, and track job progress live — while workers manage their schedule from a dedicated dashboard.",
    features: [
      { title: "Service Booking",    desc: "Browse categories and book a professional with a few taps." },
      { title: "Real-time Tracking", desc: "Socket.io-powered live status updates from booking to job completion." },
      { title: "Dual Dashboards",    desc: "Separate views for customers and service providers with role-based access." },
      { title: "JWT Auth",           desc: "Secure token-based authentication protecting all API routes." },
      { title: "Reviews & Ratings",  desc: "Post-service feedback system to maintain quality on the platform." },
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    techIcons: [
      { label: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { label: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { label: "Express",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { label: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    ],
  },

  tradeorbit: {
    title: "TradeOrbit",
    category: "Web Development",
    image: "assets/images/zerodha_clone.jpg",
    github: "https://github.com/AvishkarChavhan/TradeOrbit",
    live: "#",
    overview: "TradeOrbit is a Zerodha-inspired stock trading platform frontend clone. It replicates the professional trading UI with a live market watchlist, interactive candlestick charts, and a portfolio overview panel.",
    problem: "Learning stock trading interfaces requires access to real platforms, which can be intimidating or require funds. Beginners need a safe, realistic environment to understand trading UI patterns.",
    solution: "A pixel-accurate frontend clone of a professional trading platform — letting developers and learners explore and study real-world UI/UX patterns without any financial risk.",
    features: [
      { title: "Market Watchlist",   desc: "Real-time style UI for tracking multiple stocks simultaneously." },
      { title: "Candlestick Charts", desc: "Interactive Chart.js-powered charts with zoom and time-range controls." },
      { title: "Portfolio Panel",    desc: "Overview of holdings, P&L breakdown, and asset allocation view." },
      { title: "Order Placement UI", desc: "Buy/sell modal with order type selection (market, limit, SL)." },
      { title: "Responsive Layout",  desc: "Fully responsive design adapting from mobile to wide-screen trading setups." },
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
    techIcons: [
      { label: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { label: "CSS3",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    ],
  },

  frindora: {
    title: "Frindora",
    category: "Web Development",
    image: "assets/images/frindora.jpg",
    github: "https://github.com/AvishkarChavhan/Frindora",
    live: "#",
    overview: "Frindora is a social friend-discovery web app designed to help people find like-minded connections. It features interest-based profile matching, a friend request system, and real-time one-on-one chat.",
    problem: "Most social platforms are built around existing connections. There's no focused, safe space for people to discover new friends based purely on shared interests.",
    solution: "A purpose-built friend-discovery app where users create interest profiles, get matched with compatible people, and chat in real time — removing the noise of traditional social media.",
    features: [
      { title: "Interest Matching", desc: "Algorithm surfaces profiles based on overlapping interest tags." },
      { title: "Friend Requests",   desc: "Send, accept, or decline friend requests with notification support." },
      { title: "Real-time Chat",    desc: "Socket.io-powered instant messaging between connected friends." },
      { title: "Profile System",    desc: "Rich user profiles with bio, interests, and profile picture upload." },
      { title: "Secure Auth",       desc: "JWT-based login with protected routes and token refresh flow." },
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Socket.io"],
    techIcons: [
      { label: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { label: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { label: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    ],
  },

  meetnova: {
    title: "MeetNova",
    category: "Web Design",
    image: "assets/images/meetnova.jpg",
    github: "https://github.com/AvishkarChavhan/MeetNova",
    live: "#",
    overview: "MeetNova is a Zoom-inspired video conferencing application built with WebRTC for peer-to-peer video and audio. It supports shareable room links, screen sharing, and real-time participant management.",
    problem: "Most video conferencing tools are either paywalled or overly complex for casual meetings. Developers also lack a clean, well-structured reference implementation of WebRTC in the browser.",
    solution: "A lightweight, open video conferencing app that runs entirely in the browser using WebRTC — no plugins, no downloads. Instant room creation with a shareable link and a clean, minimal UI.",
    features: [
      { title: "Peer-to-peer Video",  desc: "WebRTC handles direct browser-to-browser video and audio streams." },
      { title: "Room Links",          desc: "Each meeting gets a unique shareable URL for instant access." },
      { title: "Screen Sharing",      desc: "One-click screen share using the browser's getDisplayMedia API." },
      { title: "Mute Controls",       desc: "Toggle audio/video on the fly with intuitive in-call controls." },
      { title: "Real-time Signaling", desc: "Socket.io manages WebRTC signaling for connection negotiation." },
    ],
    tech: ["WebRTC", "Socket.io", "Node.js", "JavaScript", "HTML5", "CSS3"],
    techIcons: [
      { label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { label: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { label: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { label: "CSS3",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ],
  },
};

// ── DOM refs ──────────────────────────────────────────────────
const overlay    = document.getElementById("caseStudyOverlay");
const closeBtn   = document.getElementById("caseStudyClose");
const modalInner = document.getElementById("csModalInner");
const prevBtn    = document.getElementById("csPrevBtn");
const nextBtn    = document.getElementById("csNextBtn");

const projectKeys = Object.keys(projectData);
let currentProjectIndex = 0;

// ── Render project content into modal ────────────────────────
function renderProject(projectKey) {
  const p = projectData[projectKey];
  if (!p) return;

  const modal = document.querySelector(".case-study-modal");
  if (modal) modal.scrollTop = 0;

  const techTagsHTML = p.tech
    .map(t => `<span class="tech-tag">${t}</span>`)
    .join("");

  const techIconsHTML = p.techIcons
    .map(i => `
      <div class="cs-tech-icon-item">
        <img src="${i.icon}" alt="${i.label}" />
        <span class="cs-tech-icon-label">${i.label}</span>
      </div>`)
    .join("");

  const featuresHTML = p.features
    .map(f => `
      <div class="cs-feature-item">
        <span class="cs-feature-dot"></span>
        <p class="cs-feature-text"><strong>${f.title}:</strong> ${f.desc}</p>
      </div>`)
    .join("");

  const liveBtn = p.live !== "#"
    ? `<a href="${p.live}" target="_blank" class="cs-hero-btn cs-hero-btn--live">
         <ion-icon name="globe-outline"></ion-icon> Live Demo
       </a>`
    : `<span class="cs-hero-btn cs-hero-btn--live cs-hero-btn--disabled" title="Live demo not available">
         <ion-icon name="globe-outline"></ion-icon> Live Demo
       </span>`;

  const counter = `<span class="cs-counter">${currentProjectIndex + 1} / ${projectKeys.length}</span>`;

  modalInner.innerHTML = `
    <div class="cs-hero">
      <img src="${p.image}" alt="${p.title}" />
      <div class="cs-hero-info">
        <div class="cs-hero-left">
          <h2 class="cs-title">${p.title}</h2>
          <span class="cs-category-badge">${p.category}</span>
        </div>
        <div class="cs-hero-actions">
          ${counter}
          <a href="${p.github}" target="_blank" class="cs-hero-btn">
            <ion-icon name="logo-github"></ion-icon> GitHub
          </a>
          ${liveBtn}
        </div>
      </div>
    </div>

    <div class="cs-body">

      <div class="cs-overview">
        <p class="cs-section-label">Overview</p>
        <p class="cs-description">${p.overview}</p>
      </div>

      <p class="cs-section-label">Problem &amp; Solution</p>
      <div class="cs-ps-grid">
        <div class="cs-ps-card cs-ps-card--problem">
          <div class="cs-ps-header">
            <ion-icon name="alert-circle-outline" class="cs-ps-icon"></ion-icon>
            <span class="cs-ps-label">Problem</span>
          </div>
          <p class="cs-ps-text">${p.problem}</p>
        </div>
        <div class="cs-ps-card cs-ps-card--solution">
          <div class="cs-ps-header">
            <ion-icon name="checkmark-circle-outline" class="cs-ps-icon"></ion-icon>
            <span class="cs-ps-label">Solution</span>
          </div>
          <p class="cs-ps-text">${p.solution}</p>
        </div>
      </div>

      <div class="cs-features">
        <p class="cs-section-label">Key Features</p>
        <div class="cs-features-grid">
          ${featuresHTML}
        </div>
      </div>

      <div class="cs-tech">
        <p class="cs-section-label">Tech Stack</p>
        <div class="cs-tech-tags">${techTagsHTML}</div>
        <div class="cs-tech-icons">${techIconsHTML}</div>
      </div>

    </div>
  `;

  if (prevBtn) prevBtn.classList.toggle("cs-nav-disabled", currentProjectIndex === 0);
  if (nextBtn) nextBtn.classList.toggle("cs-nav-disabled", currentProjectIndex === projectKeys.length - 1);
}

// ── Open ──────────────────────────────────────────────────────
function openCaseStudy(projectKey) {
  if (overlay && overlay.parentElement !== document.body) {
    document.body.appendChild(overlay);
  }
  if (!overlay) return;

  currentProjectIndex = projectKeys.indexOf(projectKey);
  if (currentProjectIndex === -1) currentProjectIndex = 0;

  renderProject(projectKey);
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// ── Close ─────────────────────────────────────────────────────
function closeCaseStudy() {
  if (!overlay) return;
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ── Navigate prev / next ──────────────────────────────────────
function navigateProject(dir) {
  const newIndex = currentProjectIndex + dir;
  if (newIndex < 0 || newIndex >= projectKeys.length) return;
  currentProjectIndex = newIndex;

  const modal = document.querySelector(".case-study-modal");
  if (modal) {
    modal.classList.add(dir === 1 ? "cs-slide-left" : "cs-slide-right");
    setTimeout(() => {
      renderProject(projectKeys[currentProjectIndex]);
      modal.classList.remove("cs-slide-left", "cs-slide-right");
    }, 220);
  } else {
    renderProject(projectKeys[currentProjectIndex]);
  }
}

// ── Event listeners ───────────────────────────────────────────
document.querySelectorAll(".case-study-btn").forEach(btn => {
  btn.addEventListener("click", () => openCaseStudy(btn.dataset.project));
});

if (closeBtn) closeBtn.addEventListener("click", closeCaseStudy);
if (prevBtn)  prevBtn.addEventListener("click",  () => navigateProject(-1));
if (nextBtn)  nextBtn.addEventListener("click",  () => navigateProject(1));

if (overlay) {
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeCaseStudy();
  });
}

document.addEventListener("keydown", e => {
  if (!overlay || !overlay.classList.contains("active")) return;
  if (e.key === "Escape")     closeCaseStudy();
  if (e.key === "ArrowRight") navigateProject(1);
  if (e.key === "ArrowLeft")  navigateProject(-1);
});