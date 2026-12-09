
/* =========================
   REUSABLE GOLDEN PARTICLES
========================= */

function createParticles(containerId, count) {

    const particleContainer = document.getElementById(containerId);

    if (!particleContainer) return;

    for (let i = 0; i < count; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 3 + 1;
        const positionX = Math.random() * 100;
        const positionY = Math.random() * 100;
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 10;

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = positionX + "%";
        particle.style.top = positionY + "%";
        particle.style.animationDuration = duration + "s";
        particle.style.animationDelay = delay + "s";

        particleContainer.appendChild(particle);
    }
}

/* Create particles in all three scenes */

const isMobile = window.innerWidth <= 768;

createParticles("particles", isMobile ? 35 : 65);
createParticles("storyParticles", isMobile ? 25 : 45);
createParticles("memoriesParticles", isMobile ? 25 : 45);


/* =========================
   SECTION ELEMENTS
========================= */

const surpriseBtn = document.getElementById("surpriseBtn");
const discoverMemoriesBtn = document.getElementById("discoverMemoriesBtn");

const welcomeSection = document.querySelector(".welcome-section");
const storySection = document.getElementById("ourStory");
const memoriesSection = document.getElementById("ourMemories");


/* =========================
   WELCOME SCREEN ANIMATION
========================= */

if (typeof gsap !== "undefined") {

    const introTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    introTimeline.fromTo(
        ".intro",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 1.2 }
    );

    introTimeline.fromTo(
        ".welcome-content h1",
        { opacity: 0, y: 45, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.5 },
        "-=0.5"
    );

    introTimeline.fromTo(
        ".gold-line",
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 1 },
        "-=0.5"
    );

    introTimeline.fromTo(
        ".message",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 1.2 },
        "-=0.3"
    );

    introTimeline.fromTo(
        "#surpriseBtn",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.3"
    );

    introTimeline.fromTo(
        ".footer-text",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.3"
    );
}


/* =========================
   WELCOME TO STORY TRANSITION
========================= */

if (surpriseBtn && welcomeSection && storySection) {

    surpriseBtn.addEventListener("click", function () {

        surpriseBtn.disabled = true;

        if (typeof gsap !== "undefined") {

            const timeline = gsap.timeline();

            timeline.to(".welcome-content", {
                opacity: 0,
                y: -35,
                duration: 0.8,
                ease: "power2.in"
            });

            timeline.to(welcomeSection, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",

                onComplete: function () {

                    welcomeSection.style.display = "none";

                    storySection.style.display = "flex";
                    window.scrollTo(0, 0);
                }
            });

            timeline.fromTo(
                storySection,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }
            );

            timeline.fromTo(
                ".story-content",
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out"
                },
                "-=0.5"
            );

        } else {

            welcomeSection.style.display = "none";
            storySection.style.display = "flex";

        }

    });

}


/* =========================
   STORY TO MEMORIES TRANSITION
========================= */

if (discoverMemoriesBtn && storySection && memoriesSection) {

    discoverMemoriesBtn.addEventListener("click", function () {

        discoverMemoriesBtn.disabled = true;

        function showMemories() {

            storySection.style.display = "none";
            memoriesSection.style.display = "flex";

            memoriesSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Reveal photo gallery

            if (typeof gsap !== "undefined") {

                gsap.fromTo(
                    ".memories-content",
                    {
                        opacity: 0,
                        y: 30
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.2,
                        ease: "power3.out"
                    }
                );

                gsap.fromTo(
                    ".photo-card",
                    {
                        opacity: 0,
                        y: 40,
                        scale: 0.95
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power3.out",
                        delay: 0.5
                    }
                );

            } else {

                document.querySelectorAll(".photo-card").forEach(function(card) {
                    card.style.opacity = "1";
                    card.style.transform = "none";
                });

            }

        }

        if (typeof gsap !== "undefined") {

            gsap.to(".story-content", {
                opacity: 0,
                y: -30,
                duration: 0.8,
                ease: "power2.in",
                onComplete: showMemories
            });

        } else {

            showMemories();

        }

    });

}

// Beautiful floating birthday balloons
const balloonContainer = document.getElementById("balloonContainer");

function createBalloon() {
    if (!balloonContainer) return;

    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    const colors = [
        "linear-gradient(135deg, #f9df9b, #c99a35)",
        "linear-gradient(135deg, #fff0c2, #d4af37)",
        "linear-gradient(135deg, #f4c76b, #b8860b)",
        "linear-gradient(135deg, #f7dca1, #d6a84f)"
    ];

    balloon.style.left = Math.random() * 95 + "%";
    balloon.style.background = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const size = 45 + Math.random() * 25;
    balloon.style.width = size + "px";
    balloon.style.height = size * 1.25 + "px";

    balloon.style.animationDuration = (12 + Math.random() * 7) + "s";

    balloonContainer.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 20000);
}

// Create balloons slowly, one by one
setInterval(createBalloon, 1800);


/* ==============================
   OPEN MY HEART - LETTER ANIMATION
================================ */

const openLetterBtn = document.getElementById("openLetterBtn");
const loveLetter = document.getElementById("loveLetter");
const envelope = document.querySelector(".envelope");
const letterFlap = document.querySelector(".envelope-flap");

if (openLetterBtn && loveLetter && envelope && letterFlap) {

    openLetterBtn.addEventListener("click", function () {

        startRosePetals();
        // Prevent clicking multiple times
        openLetterBtn.disabled = true;

        // Open the envelope flap
        if (typeof gsap !== "undefined") {

            gsap.to(letterFlap, {
                rotateX: 180,
                duration: 1,
                ease: "power2.inOut",
                transformOrigin: "top center"
            });

            // Fade out the envelope and button
            gsap.to([envelope, openLetterBtn], {
                opacity: 0,
                y: -20,
                duration: 0.8,
                delay: 0.8,
                onComplete: function () {

                    envelope.style.display = "none";
                    openLetterBtn.style.display = "none";

                    // Reveal the letter
                    loveLetter.style.display = "block";

                   gsap.to(loveLetter, {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power3.out",
    onComplete: function () {

        const foreverMessage =
            document.getElementById("foreverMessage");

        gsap.to(foreverMessage, {
            opacity: 1,
            y: 0,
            duration: 2,
            delay: 1,
            ease: "power3.out"
        });

    }
});

                }
            });

        } else {

            // Fallback if GSAP is unavailable
            envelope.style.display = "none";
            openLetterBtn.style.display = "none";
            loveLetter.style.display = "block";
            loveLetter.style.opacity = "1";
            loveLetter.style.transform = "translateY(0)";
        }

    });

}

/* Reveal apology section */

const showLetterSectionBtn = document.getElementById("showLetterSectionBtn");
const apologySection = document.getElementById("myLetter");

if (showLetterSectionBtn && apologySection) {

    showLetterSectionBtn.addEventListener("click", function () {

        apologySection.style.display = "flex";

        if (typeof gsap !== "undefined") {
            gsap.fromTo(apologySection,
                {
                    opacity: 0,
                    y: 40
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out"
                }
            );
        } else {
            apologySection.style.opacity = "1";
        }

        apologySection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}

/* Falling Rose Petals */

const petalContainer = document.getElementById("petalContainer");
let petalInterval = null;

function createRosePetal() {

    if (!petalContainer) return;

    const petal = document.createElement("div");
    petal.classList.add("petal");

    const colors = [
        "#ff8da1",
        "#e75480",
        "#c2185b",
        "#f4a6b8",
        "#d6a84f"
    ];

    petal.style.background =
        `linear-gradient(135deg, #fff0f3, ${
            colors[Math.floor(Math.random() * colors.length)]
        })`;

    petal.style.left = Math.random() * 100 + "%";

    const duration = 7 + Math.random() * 5;
    petal.style.animationDuration = duration + "s";

    petalContainer.appendChild(petal);

    setTimeout(() => petal.remove(), duration * 1000);
}

function startRosePetals() {

    if (petalInterval) return;

    // Initial petals
    for (let i = 0; i < 8; i++) {
        setTimeout(createRosePetal, i * 350);
    }

    // Continue falling slowly
    petalInterval = setInterval(createRosePetal, 650);
}

/* ==============================
   BIRTHDAY CELEBRATION
================================ */

const startCelebrationBtn =
    document.getElementById("startCelebrationBtn");

const birthdayCelebration =
    document.getElementById("birthdayCelebration");

const birthdayWishBtn =
    document.getElementById("birthdayWishBtn");

const celebrationParticles =
    document.getElementById("celebrationParticles");

let confettiInterval = null;

if (startCelebrationBtn && birthdayCelebration) {

    startCelebrationBtn.addEventListener("click", function () {

        birthdayCelebration.style.display = "flex";

        if (typeof gsap !== "undefined") {
            gsap.fromTo(birthdayCelebration,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out"
                }
            );
        } else {
            birthdayCelebration.style.opacity = "1";
        }

        birthdayCelebration.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        startCelebrationBtn.disabled = true;
    });

}

function createConfetti() {

    if (!celebrationParticles) return;

    const confetti = document.createElement("span");
    confetti.classList.add("confetti");

    const colors = [
        "#d6a84f",
        "#f5dfaa",
        "#ff6b81",
        "#ffffff",
        "#b8860b"
    ];

    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    celebrationParticles.appendChild(confetti);

    setTimeout(() => confetti.remove(), 6500);
}

if (birthdayWishBtn) {

    birthdayWishBtn.addEventListener("click", function () {

        // Create a burst of confetti
        for (let i = 0; i < 45; i++) {
            setTimeout(createConfetti, i * 60);
        }

        // Continue a gentle confetti shower
        if (!confettiInterval) {
            confettiInterval = setInterval(createConfetti, 300);
        }

        birthdayWishBtn.textContent = "Your Wish Is Special! ❤️";
        birthdayWishBtn.disabled = true;

    });

}

/* ==============================
   BIRTHDAY CAKE CUTTING
================================ */

const cutCakeBtn = document.getElementById("cutCakeBtn");
const birthdayCake = document.querySelector(".birthday-cake");

if (cutCakeBtn && birthdayCake) {

    cutCakeBtn.addEventListener("click", function () {

        // Prevent repeated clicks
        cutCakeBtn.disabled = true;

        // Animate the cake
        birthdayCake.classList.add("cake-cut");

        // Celebrate with golden confetti
        for (let i = 0; i < 50; i++) {
            setTimeout(createConfetti, i * 50);
        }

        // Update button message
        setTimeout(() => {
            cutCakeBtn.textContent = "A Sweet Moment Together ❤️";
        }, 1200);

    });

}

