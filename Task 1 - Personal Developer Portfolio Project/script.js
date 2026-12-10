const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("click", (event) => {
    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("span");

// Load the saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.textContent = "☀";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
}

// Toggle between themes
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("theme", "light");
    }
});

const projectButtons = document.querySelectorAll(".project-details-btn");

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal");
        const modal = document.getElementById(modalId);

        modal.style.display = "flex";
        modal.querySelector(".modal-close").focus();
    });
});

function closeModal(modal) {
    modal.style.display = "none";

    const opener = document.querySelector(
        `.project-details-btn[data-modal="${modal.id}"]`
    );

    if (opener) {
        opener.focus();
    }
}

const closeButtons = document.querySelectorAll(".modal-close");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modal = button.closest(".project-modal");
        closeModal(modal);
    });
});

document.querySelectorAll(".project-modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".project-modal").forEach(modal => {
            if (modal.style.display === "flex") {
                closeModal(modal);
            }
        });
    }
});
