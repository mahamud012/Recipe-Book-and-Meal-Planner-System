// Recipe list
let recipes = [
    "Egg Sandwich - egg, bread, onion",
    "Vegetable Khichuri - rice, potato, carrot",
    "Chicken Biryani - chicken, rice, onion",
    "Pasta - pasta, tomato, cheese"
];

// Meal plan list
let meals = [];
let templates = [];

// Search recipe using ingredient
function searchRecipe() {
    let ingredient = document.getElementById("ingredient").value.toLowerCase();
    let result = "";

    for (let i = 0; i < recipes.length; i++) {
        if (recipes[i].toLowerCase().includes(ingredient) && ingredient != "") {
            result = result + recipes[i] + "<br>";
        }
    }

    if (result == "") {
        result = "No recipe found.";
    }

    document.getElementById("searchResult").innerHTML = result;
}

// Add a meal to the plan
function addMeal() {
    let day = document.getElementById("day").value;
    let type = document.getElementById("mealType").value;
    let recipe = document.getElementById("recipe").value;

    let meal = day + " - " + type + " - " + recipe;
    meals.push(meal);

    showMeals();
}

// Show meal plans
function showMeals() {
    let result = "";

    for (let i = 0; i < meals.length; i++) {
        result = result + meals[i] + "<br>";
    }

    document.getElementById("mealResult").innerHTML = result;
}

// Save meal plan as a template
function saveTemplate() {
    if (meals.length == 0) {
        alert("Please add a meal first.");
    } else {
        templates.push(meals.join(", "));
        showTemplates();
    }
}

// Show saved templates
function showTemplates() {
    let result = "";

    for (let i = 0; i < templates.length; i++) {
        result = result + "Template " + (i + 1) + ": " + templates[i] + "<br>";
    }

    document.getElementById("templateResult").innerHTML = result;
}

// Generate shopping list
function makeShoppingList() {
    let list = "";

    for (let i = 0; i < meals.length; i++) {
        if (meals[i].includes("Egg Sandwich")) {
            list = list + "Egg, Bread, Onion<br>";
        } else if (meals[i].includes("Vegetable Khichuri")) {
            list = list + "Rice, Potato, Carrot<br>";
        } else if (meals[i].includes("Chicken Biryani")) {
            list = list + "Chicken, Rice, Onion<br>";
        } else if (meals[i].includes("Pasta")) {
            list = list + "Pasta, Tomato, Cheese<br>";
        }
    }

    if (list == "") {
        list = "Please add a meal first.";
    }

    document.getElementById("shoppingResult").innerHTML = list;
}

// Update profile
function updateProfile() {
    let name = document.getElementById("name").value;
    alert("Profile updated for " + name);
}

// Change password
function changePassword() {
    let password = document.getElementById("newPassword").value;

    if (password == "") {
        alert("Please enter a new password.");
    } else {
        alert("Password changed successfully.");
        document.getElementById("newPassword").value = "";
    }
}

// Logout
function logout() {
    window.location.href = "login.html";
}
