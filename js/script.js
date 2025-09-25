let username = ""; // biar bisa dipakai global

welcomeMessage();

function welcomeMessage() {
    username = prompt("Please enter your name:");
    if (username) {
        document.getElementById("username").textContent = username;
    } else {
        alert("No name entered. Welcome message will not be personalized.");
    }
}

function validateForm() {   
    let form = document.getElementById("contactForm");
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("All fields must be filled out");
    } else {
        // tampilkan di preview
        document.getElementById("previewName").textContent = name;
        document.getElementById("previewEmail").textContent = email;
        document.getElementById("previewMessage").textContent = message;

        alert("Thank you for your message, " + (username || name) + "!");

        // reset form setelah ditampilkan di preview
        form.reset();
    }
}
