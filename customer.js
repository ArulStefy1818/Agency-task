// =====================================
// STACKLY CUSTOMER DASHBOARD FULL JS
// USER LOGIN EMAIL DISPLAY ADDED
// =====================================
document.addEventListener("DOMContentLoaded", () => {

  // OVERLAY
  const overlay = document.createElement("div");
  overlay.classList.add("sidebar-overlay");
  document.body.appendChild(overlay);

  // ELEMENTS
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const logoutBtn = document.getElementById("logoutBtn");
  const userEmail = document.getElementById("userEmail");
  const navItems = document.querySelectorAll(".nav-links li");
  const navLinks = document.querySelectorAll(".nav-links li a");


  // =====================================
  // SIDEBAR FUNCTIONS
  // =====================================
  function openSidebar(){
    sidebar.classList.add("active");
    overlay.classList.add("active");
    menuToggle.innerHTML = `<i class="fas fa-times"></i>`;
  }

  function closeSidebar(){
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    menuToggle.innerHTML = `<i class="fas fa-bars"></i>`;
  }

  // TOGGLE
  if(menuToggle){
    menuToggle.addEventListener("click", () => {
      if(sidebar.classList.contains("active")){
        closeSidebar();
      }else{
        openSidebar();
      }
    });
  }

  // OVERLAY CLOSE
  overlay.addEventListener("click", closeSidebar);

  // =====================================
  // ACTIVE NAVIGATION
  // =====================================
  navLinks.forEach(link => {
    link.addEventListener("click", function(){
      navItems.forEach(item => item.classList.remove("active"));
      this.parentElement.classList.add("active");

      if(window.innerWidth <= 992){
        closeSidebar();
      }
    });
  });

  // AUTO ACTIVE PAGE
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    if(link.getAttribute("href") === currentPage){
      navItems.forEach(item => item.classList.remove("active"));
      link.parentElement.classList.add("active");
    }
  });

  // =====================================
  // REVEAL ANIMATION
  // =====================================
  function revealOnScroll(){
    const reveals = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
    );

    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      const visible = window.innerHeight - 100;

      if(top < visible){
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // =====================================
  // PROGRESS BAR ANIMATION
  // =====================================
  const fills = document.querySelectorAll(".fill");

  fills.forEach((fill, index) => {
    const value = fill.getAttribute("data-value");

    setTimeout(() => {
      fill.style.width = value + "%";
    }, index * 300);
  });

  // =====================================
  // LOGOUT
  // =====================================
  if(logoutBtn){
    logoutBtn.addEventListener("click", () => {

      logoutBtn.innerHTML =
        `<i class="fas fa-spinner fa-spin"></i> Logging out...`;

      // Remove saved login data
      localStorage.removeItem("userEmail");
      localStorage.removeItem("email");
      sessionStorage.removeItem("userEmail");
      sessionStorage.removeItem("email");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    });
  }

  // =====================================
  // WINDOW RESIZE FIX
  // =====================================
  window.addEventListener("resize", () => {
    if(window.innerWidth > 992){
      overlay.classList.remove("active");
      menuToggle.innerHTML = `<i class="fas fa-bars"></i>`;
    }
  });

});

// =====================================
// STACKLY LOGIN USER NAME + EMAIL DISPLAY
// LOGOUT TO HOME PAGE FIX
// =====================================


window.addEventListener("load", () => {
  const emailBox = document.getElementById("userEmail");

  if (!emailBox) return;

  const email = localStorage.getItem("loggedInEmail");

  emailBox.textContent = email || "guest@stackly.com";
});

/* =========================
   SCROLL REVEAL SCRIPT
========================= */
const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-top"
);

function scrollReveal() {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  revealElements.forEach((element) => {
    const revealTop = element.getBoundingClientRect().top;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    } else {
      element.classList.remove("active");
    }
  });
}

/* Run on Scroll */
window.addEventListener("scroll", scrollReveal);

/* Run on Load */
window.addEventListener("load", scrollReveal);

/* =========================
   ADVANCED REVEAL SYSTEM
========================= */
const animatedItems = document.querySelectorAll(
  ".slide-left, .slide-right, .fade-up, .rotate-in, .zoom-in"
);

function revealDashboard() {
  const triggerPoint = window.innerHeight * 0.85;

  animatedItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerPoint) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

/* Scroll */
window.addEventListener("scroll", revealDashboard);

/* Load */
window.addEventListener("load", revealDashboard);

const items = document.querySelectorAll(
  ".card, .panel"
);

function reveal() {
  const trigger = window.innerHeight * 0.85;

  items.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// CIRCLE ANIMATION FUNCTION
function setProgress(circle, value) {
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  circle.style.strokeDasharray = `${circumference}`;
  circle.style.strokeDashoffset = `${circumference}`;

  setTimeout(() => {
    const offset = circumference - (value / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 300);
}

/* MAIN CIRCLES */
document.querySelectorAll(".card").forEach(card => {
  const circle = card.querySelector(".progress");
  const value = parseInt(card.querySelector(".circle").dataset.value);
  setProgress(circle, value);
});

/* RADIAL CHARTS */
document.querySelectorAll(".radial").forEach(item => {
  const circle = item.querySelector(".progress");
  const value = parseInt(item.dataset.value);
  setProgress(circle, value);
});

// PROGRESS ANIMATION
document.querySelectorAll(".fill").forEach(el => {
  const value = el.getAttribute("data-value");

  setTimeout(() => {
    el.style.width = value + "%";
  }, 300);
});

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal, .reveal-left").forEach(el => {
  observer.observe(el);
});

document.addEventListener("DOMContentLoaded", () => {

  const userEmailBox = document.getElementById("userEmail");
  const welcomeTitle = document.querySelector(".topbar-left h1");

  const isLoggedIn = localStorage.getItem("loggedIn");
  const savedName = localStorage.getItem("userName");
  const savedEmail = localStorage.getItem("userEmail");
  const baseTitle = h1.textContent;

  // EMAIL
  if (userEmailBox && isLoggedIn) {
    userEmailBox.textContent = savedEmail;
  }

  // WELCOME NAME
  if (welcomeTitle) {
    if (isLoggedIn && savedName&& baseTitle) {
      welcomeTitle.textContent = `Welcome, ${savedName}`;
    } else {
      h1.textContent = baseTitle;
    }
  }

});

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {

    logoutBtn.innerHTML =
      `<i class="fas fa-spinner fa-spin"></i> Logging out...`;

    // clear storage
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("email");

    sessionStorage.clear();

    setTimeout(() => {
      window.location.href = "./index.html";
    }, 1000);

  });
}