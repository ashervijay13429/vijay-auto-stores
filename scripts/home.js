const slides = document.querySelector(".slides");
const images = slides ? slides.querySelectorAll("img") : [];

let index = 0;

function showSlide() {
    if (!slides) return;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

if (nextButton) {
    nextButton.addEventListener("click", () => {
        if (!images.length) return;
        index++;
        if (index >= images.length) {
            index = 0;
        }
        showSlide();
    });
}

if (prevButton) {
    prevButton.addEventListener("click", () => {
        if (!images.length) return;
        index--;
        if (index < 0) {
            index = images.length - 1;
        }
        showSlide();
    });
}

if (slides && images.length) {
    setInterval(() => {
        index++;
        if (index >= images.length) {
            index = 0;
        }
        showSlide();
    }, 3000);
}

const boschTrigger = document.querySelector(".bosch-trigger");
const boschPopup = document.querySelector(".bosch-popup");
const BOSCH_CLOSE_DELAY_MS = 2000;
let boschCloseTimer = null;

function clearBoschCloseTimer() {
    if (boschCloseTimer) {
        clearTimeout(boschCloseTimer);
        boschCloseTimer = null;
    }
}

function scheduleBoschClose() {
    clearBoschCloseTimer();
    boschCloseTimer = window.setTimeout(() => {
        boschPopup.classList.remove("open");
        boschTrigger.setAttribute("aria-expanded", "false");
        boschPopup.setAttribute("aria-hidden", "true");
        clearBoschCloseTimer();
    }, BOSCH_CLOSE_DELAY_MS);
}

if (boschTrigger && boschPopup) {
    boschTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();

        clearBoschCloseTimer();

        const isOpen = boschPopup.classList.toggle("open");
        boschTrigger.setAttribute("aria-expanded", String(isOpen));
        boschPopup.setAttribute("aria-hidden", String(!isOpen));
    });

    boschTrigger.addEventListener("mouseenter", clearBoschCloseTimer);
    boschPopup.addEventListener("mouseenter", clearBoschCloseTimer);

    boschTrigger.addEventListener("mouseleave", (event) => {
        if (boschPopup.contains(event.relatedTarget)) {
            return;
        }

        scheduleBoschClose();
    });

    boschPopup.addEventListener("mouseleave", (event) => {
        if (boschTrigger.contains(event.relatedTarget)) {
            return;
        }

        scheduleBoschClose();
    });

    document.addEventListener("click", (event) => {
        const isClickInside = boschTrigger.contains(event.target) || boschPopup.contains(event.target);

        if (!isClickInside) {
            boschPopup.classList.remove("open");
            boschTrigger.setAttribute("aria-expanded", "false");
            boschPopup.setAttribute("aria-hidden", "true");
        }
    });
}