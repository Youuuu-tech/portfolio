/* ------------------------
   PREMIUM PORTFOLIO JS
   By: Iyed Arfaoui
------------------------- */

/* Smooth Scroll */
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

/* Sticky Navbar + Shadow on Scroll */
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("sticky-active");
    } else {
        navbar.classList.remove("sticky-active");
    }
});

/* Reveal Elements on Scroll */
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight - 100;

        if (elementTop < windowHeight) {
            el.classList.add("revealed");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* Mobile Menu */
const menuBtn = document.querySelector(".menu-btn");
const mobileNav = document.querySelector(".mobile-nav");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("open");
    mobileNav.classList.toggle("active");
});

/* Ripple Effect on Buttons */
document.querySelectorAll("button, .btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        let ripple = document.createElement("span");
        ripple.classList.add("ripple");
        this.appendChild(ripple);

        let x = e.clientX - this.offsetLeft;
        let y = e.clientY - this.offsetTop;

        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        setTimeout(() => { ripple.remove(); }, 600);
    });
});

/* 3D Hover Effect for Portfolio Cards */
document.querySelectorAll(".portfolio-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 15;
        const rotateX = (0.5 - y / rect.height) * 15;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `rotateX(0) rotateY(0) scale(1)`;
    });
});

/* Parallax Effect */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".parallax").forEach(el => {
        let speed = el.getAttribute("data-speed");
        el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
});
// CONTACT FORM BACKEND REQUEST
const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent page reload

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {
        const res = await fetch("http://localhost:5000/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        document.getElementById("response").innerText = result.message;
        form.reset(); // clear the form
    } catch (err) {
        document.getElementById("response").innerText = "Error sending message.";
        console.error(err);
    }
});
