/* ===============================
   STACKLY SIMPLE AUTH SYSTEM
   LOGIN EMAIL + NAME DISPLAY FIX
================================= */

/* FORM ELEMENTS */
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const switchToSignup = document.getElementById("switchToSignup");
const switchToLogin = document.getElementById("switchToLogin");

/* INPUTS */
const loginEmail = loginForm.querySelector('input[type="email"]');
const loginPassword = loginForm.querySelector('input[type="password"]');
const loginRole = document.getElementById("loginRole");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupConfirm = document.getElementById("signupConfirm");
const signupRole = document.getElementById("signupRole");

/* ===============================
   MESSAGE BOXES
================================= */
const signupMsg = document.createElement("p");
signupMsg.style.marginTop = "10px";
signupMsg.style.color = "#00ffcc";
signupForm.appendChild(signupMsg);

const loginMsg = document.createElement("p");
loginMsg.style.marginTop = "10px";
loginMsg.style.color = "#00ffcc";
loginForm.appendChild(loginMsg);

/* ===============================
   SWITCH FORMS
================================= */
function showLogin() {
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
  loginBtn.classList.add("active");
  signupBtn.classList.remove("active");
}

function showSignup() {
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
  signupBtn.classList.add("active");
  loginBtn.classList.remove("active");
}

loginBtn.addEventListener("click", showLogin);
signupBtn.addEventListener("click", showSignup);

switchToSignup.addEventListener("click", showSignup);
switchToLogin.addEventListener("click", showLogin);

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}
/* ===============================
   SIGNUP
================================= */
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value;
  const confirm = signupConfirm.value;
  const role = signupRole.value;

  /* ✅ FIX: role validation */
  if (!name || !email || !password || !confirm || role === "Choose your role") {
    signupMsg.textContent = "⚠ Please select your role";
    signupMsg.style.color = "orange";
    return;
  }

  if (password !== confirm) {
    signupMsg.textContent = "❌ Password does not match";
    signupMsg.style.color = "red";
    return;
  }

  if (!isValidEmail(email)) {
  signupMsg.textContent = "❌ Please enter a valid email address";
  signupMsg.style.color = "red";
  return;
 }

  const user = {
    name,
    email,
    password,
    role
  };

  localStorage.setItem(email, JSON.stringify(user));

  signupMsg.style.color = "darkgreen";
  signupMsg.textContent = "Account created successfully ✔";

  setTimeout(() => {
    signupForm.reset();
    signupMsg.textContent = "";
    showLogin();
  }, 1000);
});
/* ===============================
   LOGIN
================================= */
/* ===============================
   CUSTOMER LOGIN REDIRECT FIX
   STORE EMAIL + DISPLAY IN CUSTOMER PAGE
================================= */
/* ===============================
   SIMPLE LOGIN WITHOUT VALIDATION
   ROLE BASED REDIRECT ONLY
================================= */

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = loginEmail.value.trim();
  const role = loginRole.value;

  /* ✅ FIX: proper role validation */
  if (!email || role === "Choose your role") {
    loginMsg.style.color = "orange";
    loginMsg.textContent = "⚠ Please select your role";
    return;
  }

  if (!isValidEmail(email)) {
  loginMsg.style.color = "red";
  loginMsg.textContent = "❌ Please enter a valid email address";
  return;
}

  let storedUser = JSON.parse(localStorage.getItem(email));

  let userName = storedUser?.name || email.split("@")[0];

  localStorage.setItem("loggedInEmail", email);
  localStorage.setItem("loggedInName", userName);
  localStorage.setItem("loggedInRole", role);

  loginMsg.style.color = "darkgreen";
  loginMsg.textContent = "Logging in...";

  setTimeout(() => {
    if (role === "customer") {
      window.location.href = "./customer.html";
    } 
    else if (role === "admin") {
      window.location.href = "./admin.html";
    }
  }, 800);
});
// ===============================
// PASSWORD EYE TOGGLE
// ===============================
const toggleEyes = document.querySelectorAll(".toggle-eye");

toggleEyes.forEach(eye => {
  eye.addEventListener("click", () => {
    const input = eye.parentElement.querySelector("input");

    if (input.type === "password") {
      input.type = "text";
      eye.classList.remove("fa-eye");
      eye.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      eye.classList.remove("fa-eye-slash");
      eye.classList.add("fa-eye");
    }
  });
});
