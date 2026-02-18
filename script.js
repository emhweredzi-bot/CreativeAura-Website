// Hero Fade-in Animation
document.addEventListener("DOMContentLoaded", () => {
  const heroTitle = document.querySelector(".hero h2");
  heroTitle.style.opacity = 0;
  heroTitle.style.transform = "translateY(-40px)";

  setTimeout(() => {
    heroTitle.style.transition = "all 0.8s ease";
    heroTitle.style.opacity = 1;
    heroTitle.style.transform = "translateY(0)";
  }, 200);
});
