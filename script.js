
// LOADING SCREEN
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1200);
});

// GOLDEN TYPING EFFECT
const typingName = document.getElementById("typing-name");
const nameText = "Janani D.";
let nameIndex = 0;

function typeName() {
  if (nameIndex < nameText.length) {
    typingName.textContent += nameText.charAt(nameIndex);
    nameIndex++;
    setTimeout(typeName, 180);
  }
}
typeName();

// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuToggle.querySelector("i").classList.add("fa-bars");
    menuToggle.querySelector("i").classList.remove("fa-xmark");
  });
});

// DARK AND LIGHT MODE
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");
  themeIcon.className = isLight ? "fas fa-moon" : "fas fa-sun";
});

// HEADER SCROLL EFFECT
const header = document.querySelector(".header");
const backTop = document.getElementById("back-top");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  backTop.classList.toggle("show", window.scrollY > 400);
});

// BACK TO TOP
backTop.addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// REVEAL ON SCROLL
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// ANIMATED SKILL BARS
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width;
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".skill-track span").forEach(bar => {
  skillObserver.observe(bar);
});

// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => sectionObserver.observe(section));

// FLOATING GOLDEN PARTICLES
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * ratio;
  canvas.height = canvasHeight * ratio;

  canvas.style.width = `${canvasWidth}px`;
  canvas.style.height = `${canvasHeight}px`;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  particles = Array.from(
    { length: Math.min(65, Math.floor(canvasWidth / 18)) },
    () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      radius: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.5 + 0.15,
      alpha: Math.random() * 0.6 + 0.2
    })
  );
}

function animateParticles() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach(particle => {
    particle.y -= particle.speed;

    if (particle.y < -5) {
      particle.y = canvasHeight + 5;
      particle.x = Math.random() * canvasWidth;
    }

    ctx.beginPath();
    ctx.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = `rgba(233, 185, 73, ${particle.alpha})`;
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#e9b949";
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("visitor-name").value.trim();
  const email = document.getElementById("visitor-email").value.trim();
  const subject = document.getElementById("visitor-subject").value.trim();
  const message = document.getElementById("visitor-message").value.trim();

  if (!name || !email || !subject || !message) {
    formNote.textContent = "Please complete all fields.";
    return;
  }

  // Replace this placeholder only with an email address
  // you have chosen to publish.
  const publicEmail = "YOUR_PUBLIC_EMAIL@example.com";

  const mailSubject = encodeURIComponent(subject);
  const mailBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  formNote.textContent = "Opening your email application...";

  window.location.href =
    `mailto:${publicEmail}?subject=${mailSubject}&body=${mailBody}`;
});

// CURRENT YEAR
document.getElementById("year").textContent = new Date().getFullYear();
