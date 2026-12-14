const howButton = document.querySelector(".how-it-works");
const contactButton = document.querySelector(".contact-us");

function contactScroll(){
    window.scrollTo(0, document.body.scrollHeight)
}

function howScroll(){
    window.scrollTo(0, document.querySelector(".how-sec").scrollHeight)
}
howButton.addEventListener("click", howScroll);
contactButton.addEventListener("click", contactScroll);

const images = ["img/students.webp", "img/students2.webp", "img/students3.webp"];
let currentIndex = 0;

function changeImage(){
    currentIndex = (currentIndex + 1) % images.length;
    document.querySelector(".main-img-div").src = images[currentIndex];
}

setInterval(changeImage, 5000);

const accordionTriggers = document.querySelectorAll(".accordion-question");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

accordionTriggers.forEach((trigger) => {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;

    if (!panel) {
        throw new Error(`Accordion panel not found: ${panelId}`);
    }

    panel.style.height = "0px";
    panel.setAttribute("aria-hidden", "true");
    panel.setAttribute("inert", "");

    trigger.addEventListener("click", () => {
        const isOpening = trigger.getAttribute("aria-expanded") !== "true";
        const currentHeight = panel.getBoundingClientRect().height;

        trigger.setAttribute("aria-expanded", String(isOpening));
        panel.setAttribute("aria-hidden", String(!isOpening));

        if (isOpening) {
            panel.removeAttribute("inert");
        } else {
            panel.setAttribute("inert", "");
        }

        if (prefersReducedMotion.matches) {
            panel.style.height = isOpening ? "auto" : "0px";
            return;
        }

        panel.style.height = `${currentHeight}px`;
        void panel.offsetHeight;
        panel.style.height = isOpening ? `${panel.scrollHeight}px` : "0px";

        if (isOpening) {
            panel.addEventListener("transitionend", (event) => {
                if (
                    event.target === panel &&
                    event.propertyName === "height" &&
                    trigger.getAttribute("aria-expanded") === "true"
                ) {
                    panel.style.height = "auto";
                }
            }, { once: true });
        }
    });
});