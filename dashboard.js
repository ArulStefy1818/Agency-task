/* =========================================
STACKLY UNIVERSAL JS
All Pages Navigation + Mobile Sidebar + Redirect
========================================= */

// =========================================
// MOBILE SIDEBAR TOGGLE
// =========================================
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const menuIcon = document.getElementById("menuIcon");

if (menuToggle && sidebar) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");

    if (sidebar.classList.contains("active")) {
      menuIcon.classList.replace("fa-bars", "fa-times");
    } else {
      menuIcon.classList.replace("fa-times", "fa-bars");
    }
  });
}

// =========================================
// CLOSE SIDEBAR ON OUTSIDE CLICK
// =========================================
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 992 &&
    sidebar &&
    menuToggle &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    sidebar.classList.remove("active");

    if (menuIcon) {
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
    }
  }
});

// =========================================
// NAVIGATION REDIRECT
// =========================================
const navLinks = document.querySelectorAll(".nav-links li a");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // TARGET PAGE
    const targetPage = this.getAttribute("href");

    // REMOVE ACTIVE FROM ALL
    document.querySelectorAll(".nav-links li").forEach((item) => {
      item.classList.remove("active");
    });

    // ADD ACTIVE TO CURRENT
    this.parentElement.classList.add("active");

    // CLOSE MOBILE SIDEBAR
    if (window.innerWidth <= 992 && sidebar) {
      sidebar.classList.remove("active");

      if (menuIcon) {
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
      }
    }

    // PAGE TRANSITION
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.4s ease";

    // REDIRECT TO PAGE
    setTimeout(() => {
      window.location.href = targetPage;
    }, 400);
  });
});

// =========================================
// ACTIVE CURRENT PAGE
// =========================================
function setActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "admin.html";

  navLinks.forEach((link) => {
    const parent = link.parentElement;

    parent.classList.remove("active");

    if (link.getAttribute("href") === currentPage) {
      parent.classList.add("active");
    }
  });
}

window.addEventListener("load", setActiveNav);

// =========================================
// USER EMAIL
// =========================================
const userEmail = document.getElementById("userEmail");

if (userEmail) {
  userEmail.textContent =
    localStorage.getItem("userEmail") || "admin@stackly.com";
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    // clear login data
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("loggedInRole");
    localStorage.removeItem("loggedInUser");

    // redirect to login page
    window.location.href = "index.html";
  });
}

// =========================================
// SCROLL REVEAL ANIMATION
// =========================================
function revealOnScroll() {
  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
  );

  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// =========================================
// TOPBAR SCROLL EFFECT
// =========================================
const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {
  if (!topbar) return;

  if (window.scrollY > 50) {
    topbar.style.background = "rgba(15,23,42,0.95)";
    topbar.style.boxShadow = "0 8px 25px rgba(0,0,0,0.25)";
  } else {
    topbar.style.background = "rgba(255,255,255,0.06)";
    topbar.style.boxShadow = "none";
  }
});

// =========================================
// PAGE LOAD FADE IN
// =========================================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  }, 100);
});

/* =========================================
STACKLY PAGE REDIRECT FIX
Use this in dashboard.js
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // ALL NAV LINKS
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // GET PAGE
      const targetPage = this.getAttribute("href");

      // VALIDATE PAGE
      if (targetPage && targetPage !== "#") {
        // OPTIONAL FADE EFFECT
        document.body.style.opacity = "0";
        document.body.style.transition = "opacity 0.3s ease";

        setTimeout(() => {
          window.location.href = targetPage;
        }, 300);
      }
    });
  });

  // ACTIVE PAGE
  const currentPage =
    window.location.pathname.split("/").pop() || "admin.html";

  navLinks.forEach((link) => {
    link.parentElement.classList.remove("active");

    if (link.getAttribute("href") === `./${currentPage}`) {
      link.parentElement.classList.add("active");
    }
  });

  // FADE IN
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

window.addEventListener("load", () => {
  const emailBox = document.getElementById("userEmail");

  if (!emailBox) return;

  const email = localStorage.getItem("loggedInEmail");

  emailBox.textContent = email || "guest@stackly.com";
});


function saveProfile() {
  let name = document.getElementById("name");
  let email = document.getElementById("profileEmail"); // FIXED
  let phone = document.getElementById("phone");
  let msg = document.getElementById("profileMsg");

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name.value.trim() === "" || email.value.trim() === "" || phone.value.trim() === "") {
    msg.innerText = "❌ Please fill all fields";
    msg.className = "msg error";
    return;
  }

  if (!emailPattern.test(email.value)) {
    msg.innerText = "❌ Invalid email format";
    msg.className = "msg error";
    return;
  }

  msg.innerText = "✅ Profile updated successfully!";
  msg.className = "msg success";

  setTimeout(() => {
    document.getElementById("profileForm").reset();
    msg.innerText = "";
  }, 2000);
}

/* =========================
   PASSWORD VALIDATION
========================= */
function updatePassword() {
  let oldPass = document.getElementById("oldPassword");
  let newPass = document.getElementById("newPassword");
  let confirmPass = document.getElementById("confirmPassword");
  let msg = document.getElementById("passwordMsg");

  if (
    oldPass.value.trim() === "" ||
    newPass.value.trim() === "" ||
    confirmPass.value.trim() === ""
  ) {
    msg.innerText = "❌ Please fill all fields";
    msg.className = "msg error";
    return;
  }

  if (newPass.value.length < 6) {
    msg.innerText = "❌ Password must be at least 6 characters";
    msg.className = "msg error";
    return;
  }

  if (newPass.value !== confirmPass.value) {
    msg.innerText = "❌ Passwords do not match";
    msg.className = "msg error";
    return;
  }

  msg.innerText = "✅ Password updated successfully!";
  msg.className = "msg success";

  setTimeout(() => {
    document.getElementById("passwordForm").reset();
    msg.innerText = "";
  }, 2000);
}