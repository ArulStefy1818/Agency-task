/* Back Button */
document.getElementById("backBtn").addEventListener("click", () => {
  window.history.back();
});

/* Subtle 3D Hover Animation */
const errorBox = document.querySelector(".error-box");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 45;
  const y = (window.innerHeight / 2 - e.clientY) / 45;

  errorBox.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});

document.addEventListener("mouseleave", () => {
  errorBox.style.transform = "rotateY(0deg) rotateX(0deg)";
});