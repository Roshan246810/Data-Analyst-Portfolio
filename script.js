// ===============================
// Smooth Scroll for Navigation
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// Typing Effect
// ===============================

const text = "Aspiring Data Analyst";
const typingElement = document.querySelector(".hero h2");

let index = 0;

function typeText() {

    if (!typingElement) return;

    if (index < text.length) {

        typingElement.textContent += text.charAt(index);

        index++;

        setTimeout(typeText, 100);

    }

}

if (typingElement) {

    typingElement.textContent = "";

    typeText();

}





// ===============================
// Fade-in Animation on Scroll
// ===============================

const hiddenElements = document.querySelectorAll(

".about, .skills, .projects, .certificates, .resume, .contact"

);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

hiddenElements.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(40px)";

    el.style.transition="all 0.8s ease";

    observer.observe(el);

});


// ===============================
// Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

const throttle = (func, limit) => {
    let inProgress = false;
    return (...args) => {
        if (!inProgress) {
            func(...args);
            inProgress = true;
            setTimeout(() => (inProgress = false), limit);
        }
    };
};

const handleScroll = () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
};

window.addEventListener("scroll", throttle(handleScroll, 100));

// ===============================
// Dynamic Copyright Year
// ===============================

const yearSpan = document.getElementById("current-year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}