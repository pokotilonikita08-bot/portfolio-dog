const burger = document.querySelector(".header-burger");
const menu = document.querySelector(".menu-js");

burger.addEventListener("click", function () {
  menu.classList.toggle("active");
});
