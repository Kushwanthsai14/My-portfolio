const projects = [
  {
    title: "IoT Health Monitoring System",
    description: "Real-time heart rate, SpO₂ and body temperature monitoring using Arduino Uno and ESP8266 with cloud visualization.",
    tags: ["Arduino Uno", "MAX30100", "ESP8266", "ThingSpeak"],
    url: "https://github.com/Kushwanthsai14/Health-Monitoring-system",
    featured: true
  },
  {
    title: "Expense Tracker",
    description: "A Flask application for income and expense management with authentication and complete CRUD operations.",
    tags: ["Python", "Flask", "SQLite / MySQL"],
    url: "https://github.com/Kushwanthsai14"
  },
  {
    title: "Traffic Light Controller",
    description: "A digital traffic light controller designed and simulated using Verilog HDL.",
    tags: ["Verilog", "HDL", "Digital Design"],
    url: "https://github.com/Kushwanthsai14/Traffic-light-controller-using-verilog"
  },
  {
    title: "AI Career Advisor",
    description: "An AI-powered concept that helps users explore suitable career directions.",
    tags: ["AI", "Software"],
    url: "https://github.com/Kushwanthsai14/Ai-carrer-advisor"
  },
  {
    title: "CampusConnect AI",
    description: "An AI-focused campus project built to connect information and users.",
    tags: ["AI", "Software"],
    url: "https://github.com/Kushwanthsai14/CampusConnectAI"
  },
  {
    title: "CareSignal Medical Hub",
    description: "A medical awareness web app with AI-assisted educational conversations, medicine lookup and multilingual support. Designed for learning, without diagnosis or prescribing.",
    tags: ["Python", "Flask", "Gemini", "SQLite"],
    url: "https://github.com/Kushwanthsai14/CareSignal-Medical-Hub"
  },
  {
    title: "This Portfolio",
    description: "A responsive, interactive portfolio engineered with semantic HTML, modern CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/Kushwanthsai14/My-portfolio"
  }
];

const certificates = [
  ["Fundamentals of Deep Learning", "assets/cert-nvidia-deep-learning.jpg", "NVIDIA"],
  ["VLSI Design with AI: Basics to Advanced", "assets/cert-vlsi-internshala.jpg", "Internshala Trainings · 8 weeks"],
  ["Drone Developer Certification", "assets/cert-drone-developer.jpg", "Reliance Foundation Skilling Academy · 150 hrs"],
  ["Generative AI Literacy", "assets/cert-genai-literacy.jpg", "Simplilearn SkillUP"],
  ["In-plant Training Certificate", "assets/cert-bsnl-training.jpg", "BSNL, Eluru"],
  ["36 Hours Hackathon", "assets/36hrs hackaton.jpg", "Hackathon"],
  ["Gemini AI", "assets/Gemini certificate.jpg", "Google Gemini"],
  ["DBMS", "assets/DBMS CERTIFICATE cropped.jpg", "Scaler Topics"],
  ["Infosys", "assets/INFOSYS CERTIFICATE.jpg", "Infosys"]
];

const projectGrid = document.querySelector("#project-grid");
const certificateGrid = document.querySelector("#certificate-grid");

// The artwork is illustrative photography. Each project has its own color and icon.
const projectArtwork = [
  { image: "health.jpg", color: "#ff788c", icon: '<path d="M2 12h5l3-7 4 14 3-7h5"/>' },
  { image: "expense-tracker.png", custom: true, color: "#f4c76b", icon: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 9V6l14-3v3m1 8h3"/>' },
  { image: "traffic.jpg", color: "#68e3ab", icon: '<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M12 6h.01M12 12h.01M12 18h.01" stroke-width="3"/>' },
  { image: "career-advisor.jpg", custom: true, color: "#aa9cff", icon: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>' },
  { image: "campus.jpg", color: "#70baff", icon: '<path d="M2 9 12 4l10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7"/>' },
  { image: "medical-hub.png", custom: true, color: "#53dfd1", icon: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>' },
  { image: "portfolio.jpg", color: "#f18cda", icon: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>' }
];

// Each card is a real link, so the entire image and text are clickable.
projectGrid.innerHTML = projects.map((project, index) => {
  const art = projectArtwork[index];
  return `
    <a class="project-card reveal${project.featured ? " featured" : ""}${art.custom ? " custom-art" : ""}"
       href="${project.url}" target="_blank" rel="noopener"
       data-color="${art.color}" style="--project-color:${art.color}"
       aria-label="Open ${project.title} on GitHub (new tab)">
      <img class="project-photo" src="assets/projects/${art.image}" alt="" loading="lazy">
      <div class="project-top">
        <span class="project-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">${art.icon}</svg>
        </span>
        <span class="project-link" aria-hidden="true">↗</span>
      </div>
      <div class="project-content">
        <span class="project-number">PROJECT ${String(index + 1).padStart(2, "0")}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      </div>
    </a>
  `;
}).join("");

const projectCards = [...projectGrid.querySelectorAll(".project-card")];
let scrollProject = null;
let hoverProject = null;

function applyProjectColor() {
  const active = hoverProject || scrollProject;
  document.body.classList.toggle("project-scene-active", Boolean(active));
  if (active) document.body.style.setProperty("--scene-color", active.dataset.color);
}

// The page accent follows the project in view or under the pointer.
const projectObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) scrollProject = entry.target;
    else if (scrollProject === entry.target) scrollProject = null;
  });
  applyProjectColor();
}, { rootMargin: "-30% 0px -30% 0px" });
projectCards.forEach(card => {
  projectObserver.observe(card);
  card.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") { hoverProject = card; applyProjectColor(); }
  });
  card.addEventListener("pointerleave", () => { hoverProject = null; applyProjectColor(); });
  card.addEventListener("focus", () => { hoverProject = card; applyProjectColor(); });
  card.addEventListener("blur", () => { hoverProject = null; applyProjectColor(); });
});

// Learning is presented as a selectable exhibit with a large certificate preview.
certificateGrid.innerHTML = `
  <div class="credential-showcase">
    <div class="credential-stage">
      <button type="button" class="credential-preview" data-open-certificate>
        <img src="${certificates[0][1]}" alt="${certificates[0][0]} certificate">
        <span class="preview-hint">Open certificate ↗</span>
      </button>
      <div class="credential-caption">
        <div><p class="credential-issuer"></p><h3 class="credential-title"></h3></div>
        <span class="credential-count" aria-live="polite"></span>
      </div>
      <div class="credential-controls">
        <button type="button" data-step="-1" aria-label="Previous certificate">← Previous</button>
        <button type="button" data-step="1" aria-label="Next certificate">Next →</button>
      </div>
    </div>
    <div class="credential-list" aria-label="Choose a certificate">
      ${certificates.map(([title, , issuer], index) => `
        <button type="button" class="credential-choice" data-index="${index}" aria-pressed="false">
          <span class="credential-number">${String(index + 1).padStart(2, "0")}</span>
          <span><strong>${title}</strong><small>${issuer}</small></span>
          <span class="choice-arrow" aria-hidden="true">↗</span>
        </button>
      `).join("")}
    </div>
  </div>
`;

let selectedCertificate = 0;
const credentialPreview = certificateGrid.querySelector(".credential-preview");
const credentialChoices = [...certificateGrid.querySelectorAll(".credential-choice")];
function showCredential(index) {
  selectedCertificate = (index + certificates.length) % certificates.length;
  const [title, image, issuer] = certificates[selectedCertificate];
  const previewImage = credentialPreview.querySelector("img");
  previewImage.src = image;
  previewImage.alt = title + " certificate";
  credentialPreview.setAttribute("aria-label", "Open " + title + " certificate");
  certificateGrid.querySelector(".credential-title").textContent = title;
  certificateGrid.querySelector(".credential-issuer").textContent = issuer;
  certificateGrid.querySelector(".credential-count").textContent =
    (selectedCertificate + 1) + " / " + certificates.length;
  credentialChoices.forEach((choice, position) => {
    choice.setAttribute("aria-pressed", String(position === selectedCertificate));
  });
}
showCredential(0);

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const navLinks = [...nav.querySelectorAll("a")];

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});

navLinks.forEach(link => link.addEventListener("click", closeMenu));

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

const sections = [...document.querySelectorAll("main section[id]")];
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => activeObserver.observe(section));

// Only hide elements for entrance animations when JavaScript is available.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion-ready");
}
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxViewport = lightbox.querySelector(".lightbox-viewport");
const zoomLevel = lightbox.querySelector("#zoom-level");
let certificateZoom = 1;

function setCertificateZoom(value) {
  certificateZoom = Math.max(1, Math.min(3, value));
  lightboxViewport.style.setProperty("--zoom", certificateZoom);
  zoomLevel.textContent = Math.round(certificateZoom * 100) + "%";
  lightbox.querySelector("#zoom-out").disabled = certificateZoom === 1;
  lightbox.querySelector("#zoom-in").disabled = certificateZoom === 3;
}

lightbox.querySelector("#zoom-in").addEventListener("click", () => setCertificateZoom(certificateZoom + .5));
lightbox.querySelector("#zoom-out").addEventListener("click", () => setCertificateZoom(certificateZoom - .5));
lightbox.querySelector("#zoom-reset").addEventListener("click", () => setCertificateZoom(1));
lightboxImage.addEventListener("click", () => setCertificateZoom(certificateZoom === 1 ? 2 : 1));

function openCertificate(card) {
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  setCertificateZoom(1);
  lightboxViewport.scrollTo(0, 0);
  lightbox.showModal();
}

certificateGrid.addEventListener("click", event => {
  const choice = event.target.closest("[data-index]");
  const step = event.target.closest("[data-step]");
  if (choice) showCredential(Number(choice.dataset.index));
  if (step) showCredential(selectedCertificate + Number(step.dataset.step));
  if (event.target.closest("[data-open-certificate]")) openCertificate(credentialPreview);
});

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  let scrollFrame = 0;
  function updateScrollEffects() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    document.documentElement.style.setProperty("--portrait-shift", `${Math.min(window.scrollY * .12, 55)}px`);
    document.documentElement.style.setProperty("--scene-shift", `${Math.min(window.scrollY * .06, 90)}px`);
    document.documentElement.style.setProperty("--scene-strength", String(Math.max(.65, 1 - window.scrollY / 1400)));
    projectCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * .045;
        card.style.setProperty("--scroll-photo-y", Math.max(-20, Math.min(20, offset)) + "px");
      }
    });
    scrollFrame = 0;
  }
  function scheduleScrollEffects() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
  }
  window.addEventListener("scroll", scheduleScrollEffects, { passive: true });
  window.addEventListener("resize", scheduleScrollEffects);
  updateScrollEffects();
}

if (!reduceMotion && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
  document.querySelectorAll(".project-card, .skill-card, .education-card, .certificate-card, .principles article").forEach(card => {
    card.classList.add("pointer-card");
    card.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--spot-x", `${x * 100}%`);
      card.style.setProperty("--spot-y", `${y * 100}%`);
      card.style.setProperty("--image-x", `${(x - .5) * 14}px`);
      card.style.setProperty("--image-y", `${(y - .5) * 14}px`);
      card.style.setProperty("--tilt-x", `${(.5 - y) * 5}deg`);
      card.style.setProperty("--tilt-y", `${(x - .5) * 5}deg`);
    }, { passive: true });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });

  const pointerEffect = document.createElement("div");
  pointerEffect.className = "pointer-effects";
  pointerEffect.setAttribute("aria-hidden", "true");
  const pointerRing = document.createElement("span");
  pointerRing.className = "pointer-effects-ring";
  pointerEffect.append(pointerRing);
  document.body.append(pointerEffect);

  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  let visible = false, frame = 0, lastSpark = 0;
  function followPointer() {
    if (!visible) { frame = 0; return; }
    currentX += (targetX - currentX) * .24;
    currentY += (targetY - currentY) * .24;
    pointerEffect.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    frame = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > .1
      ? requestAnimationFrame(followPointer) : 0;
  }
  function addSpark(x, y) {
    const spark = document.createElement("span");
    spark.className = "pointer-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    document.body.append(spark);
    const animation = spark.animate([
      { transform: "translate(0, 0) scale(1)", opacity: .75 },
      { transform: `translate(${(Math.random() - .5) * 24}px, ${(Math.random() - .5) * 24}px) scale(0)`, opacity: 0 }
    ], { duration: 420, easing: "ease-out" });
    animation.onfinish = () => spark.remove();
  }
  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) { currentX = targetX; currentY = targetY; }
    visible = true;
    pointerEffect.classList.add("is-visible");
    pointerEffect.classList.toggle("is-interactive", Boolean(
      event.target.closest("a, button, [role='button'], input, textarea, select")
    ));
    if (!frame) frame = requestAnimationFrame(followPointer);
    if (performance.now() - lastSpark > 45) {
      addSpark(currentX, currentY);
      lastSpark = performance.now();
    }
  }, { passive: true });
  window.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") return;
    pointerRing.animate([
      { boxShadow: "0 0 0 0 rgba(184,255,61,.55)" },
      { boxShadow: "0 0 0 22px rgba(184,255,61,0)" }
    ], { duration: 450, easing: "ease-out" });
  }, { passive: true });
  function hidePointerEffect() {
    visible = false;
    pointerEffect.classList.remove("is-visible", "is-interactive");
  }
  document.documentElement.addEventListener("pointerleave", hidePointerEffect);
  window.addEventListener("blur", hidePointerEffect);
}

/* Memory game. The sequence stores tile numbers in the order shown. */
const memoryStart = document.querySelector("#memory-start");
const memoryStatus = document.querySelector("#memory-status");
const memoryTiles = [...document.querySelectorAll(".memory-tile")];
let sequence = [];
let playerPosition = 0;
let acceptingInput = false;

function waitFor(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function enableTiles(enabled) {
  memoryTiles.forEach(tile => { tile.disabled = !enabled; });
}

async function showRound() {
  acceptingInput = false;
  enableTiles(false);
  playerPosition = 0;
  sequence.push(Math.floor(Math.random() * memoryTiles.length));
  memoryStatus.textContent = "Round " + (sequence.length - 2) + ". Watch the sequence.";
  await waitFor(650);

  for (const tileIndex of sequence) {
    const tile = memoryTiles[tileIndex];
    tile.classList.add("lit");
    memoryStatus.textContent = "Tile " + (tileIndex + 1);
    await waitFor(520);
    tile.classList.remove("lit");
    await waitFor(230);
  }

  acceptingInput = true;
  enableTiles(true);
  memoryStatus.textContent = "Your turn. Repeat the sequence.";
  memoryTiles[0].focus({ preventScroll: true });
}

memoryStart.addEventListener("click", async () => {
  sequence = [0, 0];
  sequence = sequence.map(() => Math.floor(Math.random() * memoryTiles.length));
  memoryStart.disabled = true;
  memoryStart.textContent = "Playing…";
  await showRound();
});

memoryTiles.forEach((tile, tileIndex) => {
  tile.addEventListener("click", async () => {
    if (!acceptingInput) return;

    if (sequence[playerPosition] !== tileIndex) {
      acceptingInput = false;
      enableTiles(false);
      memoryStatus.textContent = "That was a different tile. Try a new game!";
      memoryStart.disabled = false;
      memoryStart.textContent = "Play again";
      memoryStart.focus({ preventScroll: true });
      return;
    }

    playerPosition += 1;
    if (playerPosition === sequence.length) {
      acceptingInput = false;
      enableTiles(false);
      if (sequence.length >= 6) {
        memoryStatus.textContent = "You completed all four rounds!";
        memoryStart.disabled = false;
        memoryStart.textContent = "Play again";
        memoryStart.focus({ preventScroll: true });
        return;
      }
      memoryStatus.textContent = "Correct! Next round.";
      await waitFor(800);
      await showRound();
    }
  });
});
/* A soft light follows the pointer across each section. */
if (!reduceMotion && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
  document.querySelectorAll("main > section").forEach(section => {
    section.classList.add("interactive-surface");
    section.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      section.style.setProperty("--mouse-x", event.clientX - rect.left + "px");
      section.style.setProperty("--mouse-y", event.clientY - rect.top + "px");
    }, { passive: true });
  });
}
