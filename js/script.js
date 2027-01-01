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
    title: "SkillBridge",
    description: "The final version of the SkillBridge project, focused on useful software experiences.",
    tags: ["Software", "Web"],
    url: "https://github.com/Kushwanthsai14/SkillBridge-final"
  },
  {
    title: "Medical Chatbot",
    description: "A chatbot project designed for medical-related questions and information.",
    tags: ["AI", "Chatbot"],
    url: "https://github.com/Kushwanthsai14/Medical-chatbot"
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

projectGrid.innerHTML = projects.map((project, index) => `
  <article class="project-card reveal${project.featured ? " featured" : ""}">
    <div class="project-top">
      <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
      <a class="project-link" href="${project.url}" target="_blank" rel="noopener" aria-label="Open ${project.title} on GitHub">↗</a>
    </div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
  </article>
`).join("");

certificateGrid.innerHTML = certificates.map(([title, image, issuer]) => `
  <article class="certificate-card reveal" tabindex="0" role="button" aria-label="Open ${title} certificate">
    <img src="${image}" alt="${title} certificate" loading="lazy">
    <div>
      <h3>${title}</h3>
      <p>${issuer}</p>
    </div>
  </article>
`).join("");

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
const lightboxClose = lightbox.querySelector("button");

function openCertificate(card) {
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.showModal();
}

certificateGrid.addEventListener("click", event => {
  const card = event.target.closest(".certificate-card");
  if (card) openCertificate(card);
});

certificateGrid.addEventListener("keydown", event => {
  const card = event.target.closest(".certificate-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openCertificate(card);
  }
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