let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");
const dotsContainer = document.querySelector(".dots-container");

function showSlide(index) {
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    updateDots();
}

function updateDots() {
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === slideIndex);
    });
}

function createDots() {
    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        dot.addEventListener("click", () => {
            slideIndex = i;
            showSlide(slideIndex);
        });
        dotsContainer.appendChild(dot);
    });
}

document.querySelector(".next").addEventListener("click", () => {
    slideIndex++;
    showSlide(slideIndex);
});

document.querySelector(".prev").addEventListener("click", () => {
    slideIndex--;
    showSlide(slideIndex);
});

// Auto Slide
setInterval(() => {
    slideIndex++;
    showSlide(slideIndex);
}, 3000);

// Init
createDots();
showSlide(slideIndex);
