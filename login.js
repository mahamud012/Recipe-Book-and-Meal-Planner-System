
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // Get input values
    const userType = document.getElementById("userType").value;
    const userId = document.getElementById("userId").value.trim();
    const password = document.getElementById("password").value;

    // Check empty fields
    if (!userType || !userId || !password) {
        showMessage("Please fill in all fields!", "error");
        return;
    }

    // ADMIN LOGIN
    if (userType === "System Administrator") {

        const adminPassword =localStorage.getItem("adminPassword") || "admin123";

        if (userId === "admin" && password === adminPassword) {

            showMessage("Admin Login Successful!", "success");

            localStorage.setItem("loggedInUser", JSON.stringify({
                userId: "admin",
                userType: "System Administrator"
            }));

            setTimeout(function () {
                window.location.href = "index.html";
            }, 800);

        } else {

            showMessage("Invalid Admin ID or Password!", "error");

        }

        return;
    }

    // REGISTERED USER LOGIN
    const users = JSON.parse(
        localStorage.getItem("registeredUsers")
    ) || [];

    const matchedUser = users.find(function (user) {

        return (
            user.userId.toLowerCase() === userId.toLowerCase() &&
            user.password === password &&
            user.userType === userType
        );

    });

    if (matchedUser) {

        showMessage("Login Successful!", "success");

        localStorage.setItem("loggedInUser", JSON.stringify({
            fullName: matchedUser.fullName,
            userId: matchedUser.userId,
            email: matchedUser.email,
            userType: matchedUser.userType
        }));

        setTimeout(function () {

            if (matchedUser.userType === "Home Cooking Enthusiast") {
                window.location.href = "home-dashboard.html";

            } else if (matchedUser.userType === "Health-Conscious User") {
                window.location.href = "health-dashboard.html";

            } else if (matchedUser.userType === "Student") {
                window.location.href = "student-dashboard.html";
            }

        }, 1500);

    } else {

        showMessage(
            "Invalid User ID, Password or User Type!",
            "error"
        );

    }

});


// Show Message Function
function showMessage(text, type) {

    message.textContent = text;
    message.className = type;

}
