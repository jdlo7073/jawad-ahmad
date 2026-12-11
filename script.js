const education = [
  { date: "2024 — Present", degree: "Bachelor", school: "Abdul Wali Khan University of Mardan", detail: "Bachelor's degree program" },
  { date: "2022 — 2024", degree: "Higher Secondary School", school: "Peace College of Swabi", detail: "Higher Secondary Education" }
];

const certifications = [
  { short: "FE", title: "Meta Front-End Developer", org: "Meta • 2025", url: "#" },
  { short: "JS", title: "JavaScript Algorithms", org: "freeCodeCamp • 2024", url: "#" }
];

const projects = [
  { title: "Campus Connect", category: "Full-Stack", description: "A community platform that helps students discover events, form study groups, and share campus resources.", role: "Sole Developer", tech: ["React", "Node.js", "MongoDB"], outcome: "Reduced event discovery time with a responsive, searchable dashboard.", preview: "green" },
  { title: "Finance Dashboard", category: "Frontend", description: "Interactive analytics dashboard for tracking spending, savings goals, and monthly financial trends.", role: "Frontend Lead", tech: ["JavaScript", "Chart.js", "CSS"], outcome: "Improved data readability with custom visualizations and mobile-first layouts.", preview: "dark" },
  { title: "TaskFlow", category: "Frontend", description: "A lightweight team productivity app featuring boards, task filters, priorities, and progress tracking.", role: "UI/Frontend Developer", tech: ["React", "CSS Grid", "Figma"], outcome: "Cut task setup friction with keyboard-friendly interactions and reusable components.", preview: "light" }
];

const skills = [
  { icon: "</>", title: "Frontend Development", items: ["HTML5 & Semantic CSS", "JavaScript / ES6+", "React", "Responsive Design"] },
  { icon: "{};", title: "Programming", items: ["C++", "Python", "Java", "SQL"] },
  { icon: "◎", title: "Tools & Platforms", items: ["Git & GitHub", "VS Code", "Figma", "Chrome DevTools"] },
  { icon: "✓", title: "Core Competencies", items: ["Problem Solving", "Technical Writing", "Agile Collaboration", "UI/UX Thinking"] }
];

const experience = [
  { role: "Frontend Developer Intern", company: "TechNova Solutions · Remote", date: "Jun 2025 — Aug 2025", bullets: ["Built reusable React components for a customer-facing analytics portal.", "Improved mobile navigation and accessibility across five core screens.", "Collaborated in Agile sprints and participated in weekly code reviews."] },
  { role: "Web Development Volunteer", company: "Campus Innovation Society", date: "Sep 2024 — May 2025", bullets: ["Developed and maintained the society's event registration website.", "Created responsive landing pages for 12+ campus activities.", "Worked with a six-person student team to improve outreach."] }
];

const articles = [
  { date: "May 18, 2025", read: "5 min read", title: "Building Accessible React Components", excerpt: "Practical patterns for keyboard navigation, focus management, and inclusive interfaces.", symbol: "A11y" },
  { date: "Apr 02, 2025", read: "7 min read", title: "A Practical Guide to CSS Grid", excerpt: "When to use Grid, common layout patterns, and responsive design recipes.", symbol: "CSS" }
];

const achievements = [
  { icon: "★", title: "Dean's List", detail: "University · 2024" },
  { icon: "◆", title: "Hackathon Finalist", detail: "National Tech Challenge · 2025" },
  { icon: "⌁", title: "Top 10% Learner", detail: "Frontend Learning Track · 2024" }
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

document.querySelector("#education-list").innerHTML = education.map(item => `
  <article class="timeline-item">
    <time class="timeline-date">${escapeHTML(item.date)}</time>
    <div class="timeline-content"><h4>${escapeHTML(item.degree)}</h4><p>${escapeHTML(item.school)}</p><p>${escapeHTML(item.detail)}</p></div>
  </article>`).join("");

document.querySelector("#certification-list").innerHTML = certifications.map(item => `
  <article class="cert-item"><span class="cert-icon">${escapeHTML(item.short)}</span><div><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.org)}</p></div><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Verify ↗</a></article>`).join("");

const filters = document.querySelector(".filters");
["All", "Frontend", "Full-Stack"].forEach((category, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter-button${index === 0 ? " active" : ""}`;
  button.dataset.category = category;
  button.textContent = category;
  filters.appendChild(button);
});

function renderProjects(category = "All") {
  const visible = category === "All" ? projects : projects.filter(project => project.category === category);
  document.querySelector("#project-grid").innerHTML = visible.map(project => `
    <article class="project-card" data-category="${escapeHTML(project.category)}">
      <div class="project-preview">
        <div class="preview-dashboard ${project.preview === "light" ? "" : project.preview}">
          <div class="preview-sidebar"></div>
          <div class="preview-content"><div class="preview-block accent"></div><div class="preview-block"></div><div class="preview-block tall"></div><div class="preview-block tall accent"></div></div>
        </div>
      </div>
      <div class="project-body">
        <h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p>
        <div class="tech-list">${project.tech.map(tech => `<span>${escapeHTML(tech)}</span>`).join("")}</div>
        <div class="project-meta"><strong>Role:</strong> ${escapeHTML(project.role)}<br>${escapeHTML(project.outcome)}</div>
        <div class="project-links"><a href="#" target="_blank" rel="noopener noreferrer">Live Demo ↗</a><a href="#" target="_blank" rel="noopener noreferrer">Source Code &lt;/&gt;</a></div>
      </div>
    </article>`).join("");
}
renderProjects();

filters.addEventListener("click", event => {
  if (!event.target.matches(".filter-button")) return;
  document.querySelectorAll(".filter-button").forEach(button => button.classList.remove("active"));
  event.target.classList.add("active");
  renderProjects(event.target.dataset.category);
});

document.querySelector("#skills-grid").innerHTML = skills.map(skill => `
  <article class="skill-card"><div class="skill-icon">${escapeHTML(skill.icon)}</div><h3>${escapeHTML(skill.title)}</h3><ul>${skill.items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></article>`).join("");

document.querySelector("#experience-list").innerHTML = experience.map(item => `
  <article class="experience-item"><div class="experience-header"><h3>${escapeHTML(item.role)}</h3><span>${escapeHTML(item.date)}</span></div><p class="company">${escapeHTML(item.company)}</p><ul>${item.bullets.map(bullet => `<li>${escapeHTML(bullet)}</li>`).join("")}</ul></article>`).join("");

document.querySelector("#testimonial-grid").innerHTML = `
  <article class="testimonial-card"><span class="quote-mark">“</span><blockquote>Jawad consistently combines strong technical skills with a thoughtful approach to usability. His work is reliable, polished, and well communicated.</blockquote><div class="testimonial-author"><span class="avatar">SA</span><div><strong>Sarah Ahmed</strong><span>Project Supervisor, TechNova</span></div></div></article>
  <article class="testimonial-card"><span class="quote-mark">“</span><blockquote>He quickly turns requirements into practical solutions and is always ready to help teammates overcome technical challenges.</blockquote><div class="testimonial-author"><span class="avatar">MK</span><div><strong>Mohammad Khan</strong><span>Team Lead, Campus Innovation</span></div></div></article>`;

document.querySelector("#article-grid").innerHTML = articles.map(article => `
  <article class="article-card"><div class="article-thumb">${escapeHTML(article.symbol)}</div><div><time>${escapeHTML(article.date)} · ${escapeHTML(article.read)}</time><h3>${escapeHTML(article.title)}</h3><p>${escapeHTML(article.excerpt)}</p><a href="#" target="_blank" rel="noopener noreferrer">Read Article ↗</a></div></article>`).join("");

document.querySelector("#achievement-grid").innerHTML = achievements.map(item => `
  <article class="achievement-card"><div class="achievement-icon">${escapeHTML(item.icon)}</div><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}</p></div></article>`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});
navLinks.addEventListener("click", event => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("portfolio-theme", isDark ? "light" : "dark");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to dark theme" : "Switch to light theme");
});

const form = document.querySelector("#contact-form");
const toast = document.querySelector(".toast");
document.querySelector("#year").textContent = new Date().getFullYear();

function showToast(message, error = false) {
  toast.textContent = message;
  toast.classList.toggle("error", error);
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}
function setError(input, message) {
  input.classList.toggle("invalid", Boolean(message));
  input.parentElement.querySelector(".field-error").textContent = message;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let valid = true;

  setError(name, name.value.trim() ? "" : "Please enter your name.");
  if (!name.value.trim()) valid = false;

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  setError(email, emailValid ? "" : "Please enter a valid email address.");
  if (!emailValid) valid = false;

  setError(message, message.value.trim().length >= 10 ? "" : "Please enter at least 10 characters.");
  if (message.value.trim().length < 10) valid = false;

  if (!valid) {
    showToast("Please correct the highlighted fields.", true);
    form.querySelector(".invalid")?.focus();
    return;
  }

  const submitButton = form.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send Message <span aria-hidden="true">↗</span>';
    form.reset();
    showToast("Thanks! Your message is ready to be delivered.");
  }, 700);
});
