document.getElementById("contactForm").addEventListener("submit", function(e) {

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");
    let errors = document.querySelectorAll(".error");
    let successMsg = document.getElementById("successMsg");

    let isValid = true;

    errors.forEach(error => error.textContent = "");
    successMsg.textContent = "";

    if(name.value === "") {
        errors[0].textContent = "Name is required";
        isValid = false;
    }

    if(email.value === "") {
        errors[1].textContent = "Email is required";
        isValid = false;
    } else if(!email.value.includes("@")) {
        errors[1].textContent = "Invalid email format";
        isValid = false;
    }

    if(message.value === "") {
        errors[2].textContent = "Message is required";
        isValid = false;
    }

    if(!isValid) {
        e.preventDefault(); // prevent only if invalid
    } else {
        successMsg.textContent = "Form Submitted Successfully!";
    }

});