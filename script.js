document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menu");
  const navLinks = document.querySelector(".navlinks");

  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    // Toggle icon (bars ↔ xmark)
    menuBtn.classList.toggle("fa-bars");
    menuBtn.classList.toggle("fa-xmark");
  });
});



