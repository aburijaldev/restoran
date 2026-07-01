/*=========================================
    LOADER
=========================================*/

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";

    loader.style.visibility = "hidden";
  }, 2000);
});

/*=========================================
    CUSTOM CURSOR
=========================================*/

const cursor = document.querySelector(".cursor");
const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  cursor2.style.left = e.clientX + "px";
  cursor2.style.top = e.clientY + "px";
});

document.querySelectorAll("a,button,.menu-card,.story-card,.award-item,.wine-card").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    cursor2.style.transform = "translate(-50%,-50%) scale(1.6)";
  });

  item.addEventListener("mouseleave", () => {
    cursor2.style.transform = "translate(-50%,-50%) scale(1)";
  });
});

/*=========================================
    NAVBAR SCROLL
=========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("active");
  } else {
    navbar.classList.remove("active");
  }
});

/*=========================================
    BACK TO TOP
=========================================*/

const back = document.querySelector(".back-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    back.classList.add("show");
  } else {
    back.classList.remove("show");
  }
});

/*=========================================
    MOBILE MENU
=========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const icon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");

  if (navMenu.classList.contains("show")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

// Tutup menu saat link diklik
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});
/*=========================================
    COUNTER
=========================================*/

const counters = document.querySelectorAll(".counter");

const runCounter = () => {
  counters.forEach((counter) => {
    const target = +counter.dataset.target;

    const update = () => {
      const current = +counter.innerText;

      const increment = target / 100;

      if (current < target) {
        counter.innerText = Math.ceil(current + increment);

        setTimeout(update, 20);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      runCounter();

      observer.disconnect();
    }
  });
});

observer.observe(document.querySelector(".experience"));

/*=========================================
    GSAP
=========================================*/

gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content h4", {
  opacity: 0,

  y: 40,

  duration: 1,
});

gsap.from(".hero-content h1", {
  opacity: 0,

  y: 60,

  duration: 1,

  delay: 0.3,
});

gsap.from(".hero-content p", {
  opacity: 0,

  y: 60,

  duration: 1,

  delay: 0.6,
});

gsap.from(".hero-buttons", {
  opacity: 0,

  y: 60,

  duration: 1,

  delay: 0.9,
});

/*=========================================
    HERO PARALLAX
=========================================*/

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero video");

  hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});

/*=========================================
    ACTIVE MENU
=========================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 120;

    const height = section.clientHeight;

    if (pageYOffset >= top) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/*=========================================
    SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

/*=========================================
    GALLERY LIGHTBOX
=========================================*/

const images = document.querySelectorAll(".gallery-grid img");

images.forEach((img) => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.left = 0;
    overlay.style.top = 0;
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,.95)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "99999";

    const image = document.createElement("img");

    image.src = img.src;

    image.style.maxWidth = "90%";
    image.style.maxHeight = "90%";
    image.style.borderRadius = "15px";

    overlay.appendChild(image);

    overlay.onclick = () => overlay.remove();

    document.body.appendChild(overlay);
  });
});

/*=========================================
    SCROLL PROGRESS
=========================================*/

const progress = document.createElement("div");

progress.style.position = "fixed";
progress.style.left = 0;
progress.style.top = 0;
progress.style.height = "4px";
progress.style.background = "#C8A96A";
progress.style.zIndex = "999999";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;

  const current = window.pageYOffset;

  progress.style.width = (current / total) * 100 + "%";
});

/*=========================================
    AUTO HIDE NAVBAR
=========================================*/

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const current = window.pageYOffset;

  if (current > lastScroll && current > 150) {
    navbar.style.transform = "translateY(-100%)";
  } else {
    navbar.style.transform = "translateY(0)";
  }

  lastScroll = current;
});

/*=========================================
    FADE UP
=========================================*/

const fades = document.querySelectorAll(".fade-up");

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

fades.forEach((f) => {
  fadeObserver.observe(f);
});
