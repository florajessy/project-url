const menuToggle = document.getElementById("menuToggle");
const submenu = document.getElementById("submenu");

menuToggle.addEventListener("click", function (e) {
  e.preventDefault(); // prevent page jump
  submenu.style.display =
    submenu.style.display === "block" ? "none" : "block";
});


function reveal() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
