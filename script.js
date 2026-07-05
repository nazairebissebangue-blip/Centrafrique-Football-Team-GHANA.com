/* ==========================
   LOADER
========================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
  }, 1200);
});

/* ==========================
   MOBILE MENU
========================== */
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
      icon.classList.replace("fa-bars", "fa-times");
    } else {
      icon.classList.replace("fa-times", "fa-bars");
    }
  });
}

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    if (menuBtn) {
      const icon = menuBtn.querySelector("i");
      icon.classList.replace("fa-times", "fa-bars");
    }
  });
});

/* ==========================
   DARK / LIGHT MODE
========================== */
const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light-mode")) {
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "light");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "dark");
    }
  });

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");

    const icon = themeBtn.querySelector("i");
    icon.classList.replace("fa-moon", "fa-sun");
  }
}

/* ==========================
   COUNTERS
========================== */
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function startCounters() {
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let current = 0;

    const increment = target / 150;

    function update() {
      current += increment;

      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    update();
  });
}

/* ==========================
   SCROLL REVEAL
========================== */
const revealElements = document.querySelectorAll(
  ".card, .player-card, .news-card, .gallery-item, .staff-card, .stat"
);

revealElements.forEach(el => {
  el.classList.add("reveal");
});

function revealOnScroll() {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });

  const statsSection = document.querySelector(".stats");

  if (
    statsSection &&
    !counterStarted &&
    window.scrollY > statsSection.offsetTop - 500
  ) {
    startCounters();
    counterStarted = true;
  }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ==========================
   COUNTDOWN TIMER
========================== */
const countdown = document.getElementById("countdown");

if (countdown) {
  const matchDate = new Date("June 30, 2026 18:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = matchDate - now;

    if (distance <= 0) {
      countdown.innerHTML = "⚽ MATCH DAY";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) /
      (1000 * 60)
    );
    const seconds = Math.floor(
      (distance % (1000 * 60)) /
      1000
    );

    countdown.innerHTML =
      `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ==========================
   BACK TO TOP BUTTON
========================== */
const topBtn = document.getElementById("topBtn");

if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.style.display =
      window.scrollY > 400 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* ==========================
   STICKY NAVBAR EFFECT
========================== */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.style.padding = "12px 8%";
    navbar.style.background = "rgba(0,0,0,0.95)";
  } else {
    navbar.style.padding = "20px 8%";
    navbar.style.background = "rgba(0,0,0,0.7)";
  }
});

/* ==========================
   ACTIVE MENU LINK
========================== */
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const height = section.clientHeight;

    if (
      window.scrollY >= top &&
      window.scrollY < top + height
    ) {
      current = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

console.log("⚽ CFTG Website Loaded Successfully");


