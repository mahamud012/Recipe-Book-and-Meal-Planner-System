
// Load saved data
let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
let nutrition = JSON.parse(localStorage.getItem("nutrition")) || [];

let editingUser = -1;
let editingRecipe = -1;
let editingNutrition = -1;

// Save data
function saveData() {
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    localStorage.setItem("recipes", JSON.stringify(recipes));
    localStorage.setItem("nutrition", JSON.stringify(nutrition));
}

// Change Dashboard Section
function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    updateDashboard();
}

// Update Dashboard
function updateDashboard() {
    document.getElementById("totalUsers").textContent = users.length;
    document.getElementById("totalRecipes").textContent = recipes.length;
    document.getElementById("totalNutrition").textContent = nutrition.length;

    document.getElementById("reportUsers").textContent = users.length;
    document.getElementById("reportRecipes").textContent = recipes.length;
    document.getElementById("reportNutrition").textContent = nutrition.length;
}

// USER MANAGEMENT

function addUser() {
    const fullName = document.getElementById("userName").value.trim();
    const userId = document.getElementById("userId").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const userType = document.getElementById("userType").value;
    const password = document.getElementById("userPassword").value;

    if (!fullName || !userId || !email || !userType || !password) {
        alert("Please fill in all user information.");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    const duplicate = users.some(user =>
        user.userId.toLowerCase() === userId.toLowerCase() ||
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicate) {
        alert("User ID or Email already exists.");
        return;
    }

    users.push({
        fullName,
        userId,
        email,
        userType,
        password
    });

    saveData();
    clearUserForm();
    displayUsers();
    updateDashboard();

    alert("User added successfully!");
}

function clearUserForm() {
    document.getElementById("userName").value = "";
    document.getElementById("userId").value = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("userType").value = "";
    document.getElementById("userPassword").value = "";
}

function displayUsers() {
    const list = document.getElementById("userList");
    list.innerHTML = "";

    if (users.length === 0) {
        list.textContent = "No registered users found.";
        return;
    }

    users.forEach((user, index) => {
        const div = document.createElement("div");
        div.className = "data-item";

        const title = document.createElement("h3");
        title.textContent = user.fullName;

        const id = document.createElement("p");
        id.textContent = "User ID: " + user.userId;

        const email = document.createElement("p");
        email.textContent = "Email: " + user.email;

        const role = document.createElement("p");
        role.textContent = "Role: " + user.userType;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editUser(index);

        const passwordBtn = document.createElement("button");
        passwordBtn.textContent = "Change Password";
        passwordBtn.className = "password-btn";
        passwordBtn.onclick = () => changeUserPassword(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteUser(index);

        div.append(title, id, email, role, editBtn, passwordBtn, deleteBtn);
        list.appendChild(div);
    });
}

function editUser(index) {
    const user = users[index];

    const newName = prompt("Enter new full name:", user.fullName);
    if (newName === null) return;

    const newEmail = prompt("Enter new email:", user.email);
    if (newEmail === null) return;

    if (!newName.trim() || !newEmail.trim()) {
        alert("Name and email cannot be empty.");
        return;
    }

    const duplicate = users.some((item, i) =>
        i !== index && item.email.toLowerCase() === newEmail.trim().toLowerCase()
    );

    if (duplicate) {
        alert("This email is already used by another user.");
        return;
    }

    users[index].fullName = newName.trim();
    users[index].email = newEmail.trim();

    saveData();
    displayUsers();

    alert("User information updated!");
}

function changeUserPassword(index) {
    const newPassword = prompt("Enter new password (minimum 6 characters):");

    if (newPassword === null) return;

    if (newPassword.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    users[index].password = newPassword;

    saveData();

    alert("User password changed successfully!");
}

function deleteUser(index) {
    if (confirm("Are you sure you want to delete this user?")) {
        users.splice(index, 1);

        saveData();
        displayUsers();
        updateDashboard();

        alert("User deleted successfully!");
    }
}

// RECIPE MANAGEMENT

function addRecipe() {
    const name = document.getElementById("recipeName").value.trim();
    const ingredients = document.getElementById("recipeIngredients").value.trim();
    const instructions = document.getElementById("recipeInstructions").value.trim();
    const preparationTime = document.getElementById("recipeTime").value.trim();

    if (!name || !ingredients || !instructions || !preparationTime) {
        alert("Please fill in all recipe information.");
        return;
    }

    recipes.push({
        name,
        ingredients: ingredients.split(",").map(item => item.trim()),
        instructions,
        preparationTime
    });

    saveData();
    clearRecipeForm();
    displayRecipes();
    updateDashboard();

    alert("Recipe added successfully!");
}

function clearRecipeForm() {
    document.getElementById("recipeName").value = "";
    document.getElementById("recipeIngredients").value = "";
    document.getElementById("recipeInstructions").value = "";
    document.getElementById("recipeTime").value = "";
}

function displayRecipes() {
    const list = document.getElementById("recipeList");
    list.innerHTML = "";

    if (recipes.length === 0) {
        list.textContent = "No recipes available.";
        return;
    }

    recipes.forEach((recipe, index) => {
        const div = document.createElement("div");
        div.className = "data-item";

        const title = document.createElement("h3");
        title.textContent = recipe.name;

        const ingredients = document.createElement("p");
        ingredients.textContent = "Ingredients: " +
            (Array.isArray(recipe.ingredients)
                ? recipe.ingredients.join(", ")
                : recipe.ingredients || "");

        const instructions = document.createElement("p");
        instructions.textContent = "Instructions: " + recipe.instructions;

        const time = document.createElement("p");
        time.textContent = "Preparation Time: " + recipe.preparationTime;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editRecipe(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteRecipe(index);

        div.append(title, ingredients, instructions, time, editBtn, deleteBtn);
        list.appendChild(div);
    });
}

function editRecipe(index) {
    const recipe = recipes[index];

    const newName = prompt("Enter recipe name:", recipe.name);
    if (newName === null) return;

    const oldIngredients = Array.isArray(recipe.ingredients)
        ? recipe.ingredients.join(", ")
        : recipe.ingredients || "";

    const newIngredients = prompt("Enter ingredients:", oldIngredients);
    if (newIngredients === null) return;

    const newInstructions = prompt("Enter instructions:", recipe.instructions);
    if (newInstructions === null) return;

    const newTime = prompt("Enter preparation time:", recipe.preparationTime);
    if (newTime === null) return;

    if (!newName.trim() || !newIngredients.trim() ||
        !newInstructions.trim() || !newTime.trim()) {
        alert("All recipe fields are required.");
        return;
    }

    recipes[index] = {
        name: newName.trim(),
        ingredients: newIngredients.split(",").map(item => item.trim()),
        instructions: newInstructions.trim(),
        preparationTime: newTime.trim()
    };

    saveData();
    displayRecipes();

    alert("Recipe updated successfully!");
}

function deleteRecipe(index) {
    if (confirm("Delete this recipe?")) {
        recipes.splice(index, 1);

        saveData();
        displayRecipes();
        updateDashboard();

        alert("Recipe deleted successfully!");
    }
}

// NUTRITION MANAGEMENT

function addNutrition() {
    const name = document.getElementById("nutritionName").value.trim();
    const calories = document.getElementById("calories").value;
    const protein = document.getElementById("protein").value;
    const carbs = document.getElementById("carbs").value;
    const fat = document.getElementById("fat").value;

    if (!name || calories === "" || protein === "" ||
        carbs === "" || fat === "") {
        alert("Please fill in all nutrition information.");
        return;
    }

    if ([calories, protein, carbs, fat].some(value =>
        !Number.isFinite(Number(value)) || Number(value) < 0
    )) {
        alert("Nutrition values must be valid non-negative numbers.");
        return;
    }

    nutrition.push({
        name,
        calories: Number(calories),
        protein: Number(protein),
        carbs: Number(carbs),
        fat: Number(fat)
    });

    saveData();
    clearNutritionForm();
    displayNutrition();
    updateDashboard();

    alert("Nutrition information added!");
}

function clearNutritionForm() {
    document.getElementById("nutritionName").value = "";
    document.getElementById("calories").value = "";
    document.getElementById("protein").value = "";
    document.getElementById("carbs").value = "";
    document.getElementById("fat").value = "";
}

function displayNutrition() {
    const list = document.getElementById("nutritionList");
    list.innerHTML = "";

    if (nutrition.length === 0) {
        list.textContent = "No nutrition information available.";
        return;
    }

    nutrition.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "data-item";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const details = document.createElement("p");
        details.textContent =
            "Calories: " + item.calories + " | Protein: " +
            item.protein + "g | Carbs: " + item.carbs +
            "g | Fat: " + item.fat + "g";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editNutrition(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteNutrition(index);

        div.append(title, details, editBtn, deleteBtn);
        list.appendChild(div);
    });
}

function editNutrition(index) {
    const item = nutrition[index];

    const name = prompt("Food name:", item.name);
    if (name === null) return;

    const calories = prompt("Calories:", item.calories);
    if (calories === null) return;

    const protein = prompt("Protein:", item.protein);
    if (protein === null) return;

    const carbs = prompt("Carbs:", item.carbs);
    if (carbs === null) return;

    const fat = prompt("Fat:", item.fat);
    if (fat === null) return;

    const values = [calories, protein, carbs, fat];

    if (!name.trim() || values.some(value =>
        value.trim() === "" || !Number.isFinite(Number(value)) ||
        Number(value) < 0
    )) {
        alert("Please enter valid nutrition information.");
        return;
    }

    nutrition[index] = {
        name: name.trim(),
        calories: Number(calories),
        protein: Number(protein),
        carbs: Number(carbs),
        fat: Number(fat)
    };

    saveData();
    displayNutrition();

    alert("Nutrition information updated!");
}

function deleteNutrition(index) {
    if (confirm("Delete this nutrition record?")) {
        nutrition.splice(index, 1);

        saveData();
        displayNutrition();
        updateDashboard();

        alert("Nutrition record deleted!");
    }
}

// ADMIN PASSWORD CHANGE

function changeAdminPassword() {
    const oldPassword = document.getElementById("oldPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const currentPassword =
        localStorage.getItem("adminPassword") || "admin123";

    if (oldPassword !== currentPassword) {
        alert("Current password is incorrect!");
        return;
    }

    if (newPassword.length < 6) {
        alert("New password must be at least 6 characters.");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("New passwords do not match!");
        return;
    }

    localStorage.setItem("adminPassword", newPassword);

    document.getElementById("oldPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";

    alert("Admin password changed successfully!");
}

// LOGOUT

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

// Initial Display
displayUsers();
displayRecipes();
displayNutrition();
updateDashboard();
