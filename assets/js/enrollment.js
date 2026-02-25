const modal = document.getElementById('enrollmentModal');
const successMessage = document.getElementById('successMessage');

function enrollNow() {
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
    successMessage.style.display = "none"; 
}

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
};

document.getElementById('enrollmentForm').addEventListener('submit', function(event) {
    event.preventDefault();  


    successMessage.style.display = "block";


    this.reset();

    setTimeout(function() {
        closeModal();
        window.location.href = "index.html"; 
    }, 3000);
});


function enrollHome() {
    window.location.href = "classes.html";
}

function showFacilities() {
    window.location.href = "facilities.html";
}

function showInstructors() {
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


