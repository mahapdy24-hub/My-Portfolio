/* =========================
   MENU TOGGLE
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {

    navbar.classList.toggle("active");

};

/* =========================
   CLOSE MENU ON CLICK
========================= */

document.querySelectorAll(".navbar a").forEach(link => {

    link.onclick = () => {

        navbar.classList.remove("active");

    };

});

/* =========================
   HEADER SHADOW ON SCROLL
========================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 0 20px rgba(0,229,255,0.3)";

        header.style.background =
            "rgba(5,10,25,0.75)";

    }

    else {

        header.style.boxShadow = "none";

        header.style.background =
            "rgba(10,15,30,0.4)";

    }

});

/* =========================
   TYPING TEXT EFFECT
========================= */

const typingText =
    document.querySelector(".typing-text");

const words = [

    "Full Stack Developer",
    "Frontend Developer",
    "UI / UX Designer",
    "AI Enthusiast",
    "Python Programmer",
    "Creative Coder"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord =
        words[wordIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();

/* =========================
   ACTIVE NAVBAR LINK
========================= */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            .includes(current)
        ) {

            link.classList.add("active");

        }

    });

});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements =
    document.querySelectorAll(
        ".skill-box, .project-box, .certificate-box, .contact-box, .internship-box"
    );

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0px)";

        }

        else {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(50px)";

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* =========================
   BUBBLE RANDOM MOVEMENT
========================= */

const bubbles =
    document.querySelectorAll(".bubbles span");

bubbles.forEach(bubble => {

    const randomSize =
        Math.random() * 40 + 15;

    bubble.style.width =
        `${randomSize}px`;

    bubble.style.height =
        `${randomSize}px`;

    const randomLeft =
        Math.random() * 100;

    bubble.style.left =
        `${randomLeft}%`;

    const randomDuration =
        Math.random() * 10 + 8;

    bubble.style.animationDuration =
        `${randomDuration}s`;

});

/* =========================
   BUTTON GLOW EFFECT
========================= */

const buttons =
    document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow =
            "0 0 25px #00e5ff, 0 0 50px #b300ff";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});

/* =========================
   AI CHATBOT
========================= */


/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});