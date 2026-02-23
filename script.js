var themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});
var changeTextBtn = document.getElementById("changeTextBtn");
var heroTitle = document.getElementById("heroTitle");
changeTextBtn.addEventListener("click", function () {
    heroTitle.innerText = "Enjoy Shopping With Us!";
});
var toggleBtn = document.getElementById("toggleProductsBtn");
var productSection = document.getElementById("productSection");
toggleBtn.addEventListener("click", function () {
    if (productSection.style.display === "none") {
        productSection.style.display = "grid";
    } else {
        productSection.style.display = "none";
    }
});
var navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        var currentActive = document.querySelector(".active");
        currentActive.classList.remove("active");
        this.classList.add("active");

    });
});