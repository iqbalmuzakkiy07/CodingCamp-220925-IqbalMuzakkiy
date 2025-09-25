// js/script.js
welcomeMessage();

function welcomeMessage() {
    let username = prompt("Please enter your name:");
    if (username) {
        document.getElementById("username").textContent = username;
    }
    else {
        alert("No name entered. Welcome message will not be personalized.");
    }
}

validateForm();

function validateForm() {   
    let form = document.getElementById("contactForm").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name == "" || email == "" || message == "") {
        alert("All fields must be filled out");
    }
    else {
        alert("Thank you for your message, " + username + "!");
        form.reset();
    }
}