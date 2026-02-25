function enrollHome(){
    window.location.href = "classes.html";
}

function showFacilities(){
    window.location.href = "facilities.html";
}

function showInstructors(){
    window.location.href = "instructors.html";
}

function submitContact(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!name || !phone || !email || !message) {
        alert("All fields are required.");
        return;
    }

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    const phoneRegex = /^(\+?[1-9]{1,4})?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{4}$/;
    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    document.getElementById("success-message").style.display = "block";

    document.getElementById("contact-form").reset();

    setTimeout(function() {
        document.getElementById("success-message").style.display = "none";
    }, 5000);
}

document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector(".nav");
    if (!nav) return;

    const navLinks = Array.from(nav.querySelectorAll("a.col-page"));
    if (!navLinks.length) return;

    let linksContainer = nav.querySelector(".nav-links");
    if (!linksContainer) {
        linksContainer = document.createElement("div");
        linksContainer.className = "nav-links";
        nav.appendChild(linksContainer);
        navLinks.forEach(function (link) {
            linksContainer.appendChild(link);
        });
    }

    let toggleButton = nav.querySelector(".nav-toggle");
    if (!toggleButton) {
        toggleButton = document.createElement("button");
        toggleButton.type = "button";
        toggleButton.className = "nav-toggle";
        toggleButton.setAttribute("aria-label", "Toggle navigation");
        toggleButton.setAttribute("aria-expanded", "false");
        toggleButton.textContent = "Menu";
        nav.insertBefore(toggleButton, linksContainer);
    }

    function closeMenu() {
        nav.classList.remove("nav-open");
        toggleButton.setAttribute("aria-expanded", "false");
        toggleButton.textContent = "Menu";
    }

    toggleButton.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("nav-open");
        toggleButton.setAttribute("aria-expanded", String(isOpen));
        toggleButton.textContent = isOpen ? "Close" : "Menu";
    });

    linksContainer.addEventListener("click", function (event) {
        if (event.target.closest("a") && window.innerWidth <= 768) {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    document.addEventListener("click", function (event) {
        if (window.innerWidth <= 768 && nav.classList.contains("nav-open") && !nav.contains(event.target)) {
            closeMenu();
        }
    });
});
