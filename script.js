const PROJECTS = [
  {
    id: "cocreate",
    title: "CoCreate",
    category: "ai",
    tag: "AI Automation • Lead Gen",
    image: "assets/cocreate.png",
    shortDesc: "Clean, conversion-focused digital growth & AI automation agency showcase with interactive workflow previews.",
    highlights: [
      "Responsive desktop & mobile layout",
      "Interactive AI service cards & FAQs",
      "Fast, clean modern component architecture"
    ],
    chips: ["AI Automation", "Chatbots & Voice AI", "React.js", "Lead Generation"]
  },
  {
    id: "tridha",
    title: "TRIDHA",
    category: "websites",
    tag: "Luxury UI • Smart Living",
    image: "assets/tridha.png",
    shortDesc: "Editorial, luxury-styled business showcase uniting interior design, home automation, and security solutions.",
    highlights: [
      "Refined serif & sans-serif typography",
      "Full-bleed ambient hero with dual CTAs",
      "Mobile-first navigation & smooth sections"
    ],
    chips: ["Luxury UI", "Interior Design", "Smart Home", "Responsive"]
  },
  {
    id: "one8",
    title: "One8 Interiors",
    category: "websites",
    tag: "Editorial • Portfolio Studio",
    image: "assets/one8.png",
    shortDesc: "Warm, timeless studio website designed to let interior photography lead the story with clear inquiry prompts.",
    highlights: [
      "High-impact visual hierarchy & warm palette",
      "Clear project showcase & discovery flow",
      "Optimized across phones, tablets & desktops"
    ],
    chips: ["Editorial Design", "Portfolio Studio", "Full-Bleed Visuals", "Mobile Ready"]
  },
  {
    id: "rapidacez",
    title: "RapidAcez",
    category: "ai",
    tag: "Sports Academy • Booking UI",
    image: "assets/rapidacez.png",
    shortDesc: "Energetic, high-contrast web experience for a badminton and fitness academy built around instant court booking.",
    highlights: [
      "Bold yellow-on-navy athletic visual identity",
      "Prominent \"Book a Court\" conversion path",
      "Deployed fast on Vercel with mobile polish"
    ],
    chips: ["Sports Academy", "High-Contrast UI", "Booking CTAs", "Vercel"]
  },
  {
    id: "ironbone",
    title: "Iron Bone Gym & Spa",
    category: "websites",
    tag: "Fitness Brand • Dark Aesthetic",
    image: "assets/ironbone.png",
    shortDesc: "Strong, luxury-athletic dark UI combining heavy display typography, warm gold accents, and streamlined discovery.",
    highlights: [
      "High-impact hero message & brand presence",
      "Clear sections for gym, spa & reviews",
      "Fast loading & crisp responsive scaling"
    ],
    chips: ["Fitness Brand", "Bold Typography", "Dark Aesthetic", "Responsive"]
  },
  {
    id: "famous",
    title: "Famous Fitness Studio",
    category: "websites",
    tag: "Social Proof • Mobile First",
    image: "assets/famous.png",
    shortDesc: "Conversion-driven fitness studio showcase pairing striking outlined typography with prominent 4.7★ Google rating proof.",
    highlights: [
      "Immediate credibility with rating badge",
      "High-contrast orange/white callouts",
      "Smooth mobile experience & fast load speed"
    ],
    chips: ["Social Proof", "Gym Website", "Modern UI", "Mobile First"]
  },
  {
    id: "maxx",
    title: "Maxx Fitness Unisex Gym",
    category: "websites",
    tag: "Split Layout • High-Energy UI",
    image: "assets/maxx.png",
    shortDesc: "Bold diagonal split-screen fitness website engineered to grab attention instantly and drive membership inquiries.",
    highlights: [
      "Custom diagonal red/black visual composition",
      "Dual action CTAs (Join Now / Call Now)",
      "Lightweight build optimized for speed"
    ],
    chips: ["Split Layout", "High-Energy UI", "Clear CTAs", "Fast Speed"]
  }
];

// Sticky navbar transition
const navbar = document.getElementById("navbar");
const onScroll = () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Render websites one after another with scroll-reveal animations
const projectsStack = document.getElementById("projectsGrid");

function renderProjects() {
  projectsStack.innerHTML = PROJECTS.map((p, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const reverseClass = idx % 2 === 1 ? " reverse" : "";
    return `
      <article class="project-row${reverseClass}" data-id="${p.id}">
        <div class="project-media" data-open="${p.id}">
          <img src="${p.image}" alt="${p.title} website screenshot" loading="lazy" />
        </div>
        <div class="project-info">
          <p class="project-num">WEBSITE ${num} &nbsp;•&nbsp; ${p.tag}</p>
          <h3>${p.title}</h3>
          <p>${p.shortDesc}</p>
          <ul class="project-bullets">
            ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
          <div class="project-chips">
            ${p.chips.map((c) => `<span>${c}</span>`).join("")}
          </div>
          <div class="project-row-actions">
            <button type="button" class="btn-side btn-light" data-open="${p.id}">VIEW PREVIEW</button>
            <a href="#contact" class="btn-side btn-light">INQUIRE</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  projectsStack.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.open));
  });

  // Reveal each website smoothly as you scroll down
  const rows = projectsStack.querySelectorAll(".project-row");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    rows.forEach((row) => observer.observe(row));
  } else {
    rows.forEach((row) => row.classList.add("is-visible"));
  }
}

renderProjects();

// Project detail modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalInquire = document.getElementById("modalInquire");

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = `${p.title} preview`;
  document.getElementById("modalTag").textContent = p.tag;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.shortDesc;
  document.getElementById("modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  document.getElementById("modalChips").innerHTML = p.chips.map((c) => `<span>${c}</span>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalInquire.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Contact form — opens pre-filled mailto to gvssathwik88@gmail.com
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in your name, email, and message.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\nMessage:\n${message}`
  );
  window.location.href = `mailto:gvssathwik88@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email app to send to gvssathwik88@gmail.com...";
});
