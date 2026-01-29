let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec =>{
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height ){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*="' + id + '"]').classList.add
                ('active');
            })
        }
    })
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    });
});


menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// 🌗 Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Load saved theme
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-theme");
    icon.classList.replace('bx-moon', 'bx-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle("light-theme");
    const isLight = body.classList.contains("light-theme");
    icon.classList.toggle('bx-sun', isLight);
    icon.classList.toggle('bx-moon', !isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

// ================= CONTACT FORM (EmailJS) =================

(function () {
    emailjs.init("zsvt36iXMhc-9lmlm"); // replace with your public key
})();

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm(
            "service_1872oqb",   // replace
            "template_v3sq3ac",  // replace
            this
        ).then(() => {
            alert("✅ Message sent successfully!");
            contactForm.reset();
        }).catch((error) => {
            alert("❌ Failed to send message. Please try again.");
            console.error("EmailJS Error:", error);
        });
    });
}

// Close menu when clicking outside (mobile UX)
document.addEventListener("click", (e) => {
    if (!menuIcon.contains(e.target) && !navbar.contains(e.target)) {
        navbar.classList.remove("active");
        menuIcon.classList.remove("bx-x");
    }
});




