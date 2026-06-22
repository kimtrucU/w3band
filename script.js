// SLIDER
let currentIndex = 1;
showSlide(currentIndex);
function nextSlide(step) {
    currentIndex += step;
    showSlide(currentIndex);
}

function showSlide(index) {
    const slides = document.getElementsByClassName("mySlides");

    if (index > slides.length) {
        currentIndex = 1;
    }

    if (index < 1) {
        currentIndex = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[currentIndex - 1].style.display = "block";
}

// Tự động chuyển slide sau 4 giây
setInterval(function () {
    nextSlide(1);
}, 4000);

// MENU MOBILE
function toggleMenu() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    nav.classList.toggle("active");
}

function changeSlide(step) {
    nextSlide(step);
}
