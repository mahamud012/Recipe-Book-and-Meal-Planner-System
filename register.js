
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", function(e) {

    e.preventDefault();

    // Get input values
    const fullName = document.getElementById("fullName").value.trim();
    const userId = document.getElementById("userId").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const userType = document.getElementById("userType").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Get existing users
    let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    // Check password length
    if (password.length < 6) {
        showMessage("Password must be at least 6 characters!", "error");
        return;
    }

    // Check password
    if (password !== confirmPassword) {
        showMessage("Passwords do not match!", "error");
        return;
    }

    // Check duplicate User ID
    const existingUser = users.find(user =>
        user.userId.toLowerCase() === userId.toLowerCase()
    );

    if (existingUser) {
        showMessage("User ID already exists!", "error");
        return;
    }

    // Check duplicate Email
    const existingEmail = users.find(user =>
        user.email.toLowerCase() === email
    );

    if (existingEmail) {
        showMessage("Email already registered!", "error");
        return;
    }

    // Create new account
    const newUser = {
        fullName: fullName,
        userId: userId,
        email: email,
        userType: userType,
        password: password
    };

    // Save account
    users.push(newUser);

    localStorage.setItem("registeredUsers", JSON.stringify(users));

    showMessage("Registration Successful!", "success");

    // Clear form
    registerForm.reset();

    // Go to Login Page
    setTimeout(function() {
        window.location.href = "login.html";
    }, 1500);

});


// Show message
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}
