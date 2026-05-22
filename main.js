document.addEventListener("DOMContentLoaded", () => {
  populateAll();
  initScrollAnimations();
  initNavScroll();
  initMobileMenu();
  initThemeToggle();
  initContactForm();
});

function populateAll() {
  document.title = `${portfolioData.name} — Portfolio`;
  populateNav();
  populateHero();
  populateAbout();
  populateSkills();
  populateProjects();
  populateFooter();
}

function populateNav() {
  document.getElementById("nav-name").textContent = portfolioData.name;
}

function populateHero() {
  document.getElementById("hero-name").textContent = portfolioData.name;
  document.getElementById("hero-title").textContent = portfolioData.title;
  document.getElementById("hero-tagline").textContent = portfolioData.tagline;

  const cvBtn = document.getElementById("hero-cv-btn");
  if (portfolioData.social.cv && !isPlaceholder(portfolioData.social.cv)) {
    cvBtn.href = portfolioData.social.cv;
    cvBtn.style.display = "inline-flex";
  } else {
    cvBtn.style.display = "none";
  }

  const heroPhoto = document.getElementById("hero-photo");
  const heroPlaceholder = document.getElementById("hero-photo-placeholder");
  if (portfolioData.heroPhoto && !isPlaceholder(portfolioData.heroPhoto)) {
    heroPhoto.src = portfolioData.heroPhoto;
    heroPhoto.alt = portfolioData.heroPhotoAlt || portfolioData.name;
    heroPhoto.style.display = "block";
    if (heroPlaceholder) heroPlaceholder.style.display = "none";
  } else {
    heroPhoto.style.display = "none";
    if (heroPlaceholder) heroPlaceholder.style.display = "flex";
  }
}

function populateAbout() {
  const photoEl   = document.getElementById("about-photo");
  const photoWrap = document.getElementById("about-photo-wrap");

  if (portfolioData.about.photo && !isPlaceholder(portfolioData.about.photo)) {
    photoEl.src = portfolioData.about.photo;
    photoEl.alt = portfolioData.about.photoAlt;
    photoEl.style.display = "block";
  } else {
    photoWrap.innerHTML = `
      <div class="photo-placeholder">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
        <span>📷 Ganti foto kamu<br>di <code>data.js → about.photo</code></span>
      </div>`;
  }

  const bioEl = document.getElementById("about-bio");
  const bio   = portfolioData.about.bio;
  if (bio && !isPlaceholder(bio)) {
    bioEl.innerHTML = bio.split("\n\n").map(p => `<p>${p.trim()}</p>`).join("");
  } else {
    bioEl.innerHTML = `<p class="placeholder-text">✏️ Tulis bio kamu di <code>data.js → about.bio</code></p>`;
  }

  document.getElementById("about-location").textContent =
    isPlaceholder(portfolioData.location) ? "📍 [KOTA, NEGARA]" : `📍 ${portfolioData.location}`;
  document.getElementById("about-email").textContent =
    isPlaceholder(portfolioData.email) ? "✉️ [EMAIL_KAMU]" : `✉️ ${portfolioData.email}`;

  [
    { id: "link-github",    url: portfolioData.social.github },
    { id: "link-linkedin",  url: portfolioData.social.linkedin },
    { id: "link-instagram", url: portfolioData.social.instagram },
  ].forEach(({ id, url }) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && !isPlaceholder(url)) { el.href = url; el.style.display = "inline-flex"; }
    else el.style.display = "none";
  });
}

function populateSkills() {
  const container = document.getElementById("skills-grid");
  container.innerHTML = "";
  portfolioData.skills.forEach(group => {
    const card = document.createElement("div");
    card.className = "skill-card reveal";
    const cat   = isPlaceholder(group.category) ? "🏷️ Kategori" : group.category;
    const items = group.items.filter(i => !isPlaceholder(i));
    const tags  = items.length > 0
      ? items.map(i => `<span class="skill-tag">${i}</span>`).join("")
      : `<span class="skill-tag placeholder-tag">✏️ Tambahkan skill</span>`;
    card.innerHTML = `<h3 class="skill-category">${cat}</h3><div class="skill-tags">${tags}</div>`;
    container.appendChild(card);
  });
}

function populateProjects() {
  const container = document.getElementById("projects-grid");
  container.innerHTML = "";
  portfolioData.projects.forEach((proj, i) => {
    const card = document.createElement("div");
    card.className = "project-card reveal";

    const hasImage = proj.image && !isPlaceholder(proj.image);
    const imgHtml  = hasImage
      ? `<img src="${proj.image}" alt="${proj.title}" class="project-img" loading="lazy">`
      : `<div class="project-img-placeholder">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
             <rect x="3" y="3" width="18" height="18" rx="2"/>
             <circle cx="8.5" cy="8.5" r="1.5"/>
             <path d="m21 15-5-5L5 21"/>
           </svg>
           <span>📷 Gambar proyek ${i+1}<br><code>data.js → projects[${i}].image</code></span>
         </div>`;

    const tags    = proj.tags.filter(t => !isPlaceholder(t)).map(t => `<span class="project-tag">${t}</span>`).join("");
    const liveBtn = (proj.liveUrl && !isPlaceholder(proj.liveUrl)) ? `<a href="${proj.liveUrl}" target="_blank" class="btn btn-sm btn-primary">Live ↗</a>` : "";
    const repoBtn = (proj.repoUrl && !isPlaceholder(proj.repoUrl)) ? `<a href="${proj.repoUrl}" target="_blank" class="btn btn-sm btn-ghost">Repo ↗</a>` : "";
    const title   = isPlaceholder(proj.title) ? `Proyek ${i+1}` : proj.title;
    const desc    = isPlaceholder(proj.description) ? `Deskripsi proyek. Edit di <code>data.js → projects[${i}]</code>` : proj.description;

    card.innerHTML = `
      <div class="project-img-wrap">${imgHtml}</div>
      <div class="project-body">
        <div class="project-tags">${tags}</div>
        <h3 class="project-title">${title}</h3>
        <p class="project-desc">${desc}</p>
        <div class="project-links">${liveBtn}${repoBtn}</div>
      </div>`;

    container.appendChild(card);
  });
}

function populateFooter() {
  document.getElementById("footer-name").textContent = portfolioData.name;
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  [
    { id: "footer-github",   url: portfolioData.social.github },
    { id: "footer-linkedin", url: portfolioData.social.linkedin },
  ].forEach(({ id, url }) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && !isPlaceholder(url)) { el.href = url; }
    else { el.style.opacity = "0.25"; el.style.pointerEvents = "none"; }
  });
}

function initThemeToggle() {
  const btn  = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");

  function updateIcon() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    icon.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  updateIcon();

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next    = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateIcon();
  });
}

function initContactForm() {
  const form     = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const endpoint = portfolioData.formspreeEndpoint;
    if (isPlaceholder(endpoint)) {
      statusEl.className = "form-status error";
      statusEl.textContent = "⚠️ Formspree endpoint belum diisi di data.js — daftar di formspree.io dulu ya!";
      statusEl.style.display = "block";
      return;
    }

    const submitBtn = form.querySelector(".btn-submit");
    submitBtn.disabled    = true;
    submitBtn.textContent = "Mengirim...";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        statusEl.className = "form-status success";
        statusEl.textContent = "✅ Pesan terkirim! Akan segera dibalas.";
      } else {
        throw new Error();
      }
    } catch {
      statusEl.className = "form-status error";
      statusEl.textContent = "❌ Gagal mengirim. Coba lagi atau hubungi langsung via email.";
    } finally {
      submitBtn.disabled    = false;
      submitBtn.textContent = "Kirim Pesan";
      statusEl.style.display = "block";
      setTimeout(() => { statusEl.style.display = "none"; }, 6000);
    }
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("revealed"); observer.unobserve(e.target); }
    }),
    { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function initNavScroll() {
  const nav = document.getElementById("main-nav");
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 50));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const t = document.querySelector(link.getAttribute("href"));
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); closeMobileMenu(); }
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu   = document.getElementById("nav-menu");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.innerHTML = open ? "✕" : "☰";
  });
}

function closeMobileMenu() {
  document.getElementById("nav-menu").classList.remove("open");
  const t = document.getElementById("menu-toggle");
  t.setAttribute("aria-expanded", false);
  t.innerHTML = "☰";
}

function isPlaceholder(str) {
  if (!str) return true;
  return str.startsWith("[") || str.trim() === "";
}