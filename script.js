// Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Theme toggle (dark default)
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("girum-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("girum-theme", next);
  });
}

// Mobile nav
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Typing role animation
const typedEl = document.getElementById("typed-role");
if (typedEl) {
  const roles = [
    "Full-Stack Developer",
    "Computer Science Student",
    "React & Node.js Builder",
    "C++ & Python Programmer"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  const tick = () => {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 45);
    } else {
      charIdx++;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 75);
    }
  };
  setTimeout(tick, 1800);
}

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in-view"));
}

// Scroll to top button
const scrollTopBtn = document.getElementById("scroll-top");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 450);
  });
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Contact form -> opens prefilled email
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");
if (contactForm && formNote) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const message = document.getElementById("c-message").value.trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:girumgetachew157@gmail.com?subject=${subject}&body=${body}`;
    formNote.textContent = "Opening your email app — or email girumgetachew157@gmail.com directly.";
    contactForm.reset();
  });
}

// Portfolio Assistant Chat Widget
const chatFab = document.getElementById("chat-fab");
const chatPanel = document.getElementById("chat-panel");
const chatClose = document.getElementById("chat-close");
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatQuick = document.getElementById("chat-quick");

function replyFor(question) {
  const q = question.toLowerCase();
  if (q.includes("project") || q.includes("strong") || q.includes("work") || q.includes("forum")) {
    return "Girum's strongest projects are the AI-Powered Evangadi Forum (React, Express, MySQL, JWT, RAG document search), a ChatGPT-Style AI Assistant (Gemini API + MySQL), a Netflix Clone, and an Apple React app with routing and MySQL.";
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
    return "His core stack is JavaScript, React, Node.js, Express, and MySQL, plus C++ and Python from his Computer Science coursework at UAA.";
  }
  if (q.includes("educat") || q.includes("school") || q.includes("uaa") || q.includes("course")) {
    return "Girum is pursuing a B.S. in Computer Science at the University of Alaska Anchorage (expected June 2028), with completed coursework in Python, C++ I & II, Hardware Concepts, Discrete Math, and Calculus I & II.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("intern")) {
    return "Girum is open to software internships! Email him at girumgetachew157@gmail.com, call (907) 720-8245, or check github.com/Girum-Getachew1717.";
  }
  return "Girum Tegegn is a CS student at UAA building full-stack React, Node.js, and MySQL apps. Try asking about his strongest projects, tech stack, education, or contact info!";
}

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = `chat-msg ${who}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatFab && chatPanel && chatClose) {
  const toggleChat = (open) => {
    chatPanel.hidden = !open;
    chatFab.setAttribute("aria-expanded", String(open));
    if (open && chatInput) chatInput.focus();
  };
  chatFab.addEventListener("click", () => toggleChat(chatPanel.hidden));
  chatClose.addEventListener("click", () => toggleChat(false));
}

if (chatQuick) {
  chatQuick.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.q;
      addMsg(q, "user");
      setTimeout(() => addMsg(replyFor(q), "bot"), 220);
    });
  });
}

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = chatInput.value.trim();
    if (!q) return;
    addMsg(q, "user");
    chatInput.value = "";
    setTimeout(() => addMsg(replyFor(q), "bot"), 220);
  });
}
