console.log("Health Dashboard Script Initializing...");

let loggedInUser = {
    userId: "health_user",
    fullName: "Health-Conscious User",
    userType: "Health-Conscious User"
};

let recipes = [
    {
        name: "Chicken Salad",
        ingredients: ["Chicken Breast", "Lettuce", "Olive Oil", "Cucumber", "Tomatoes"],
        preparationTime: "15 mins"
    },
    {
        name: "Vegetable Soup",
        ingredients: ["Carrots", "Beans", "Broccoli", "Garlic", "Vegetable Broth"],
        preparationTime: "25 mins"
    },
    {
        name: "Oatmeal with Fruits",
        ingredients: ["Rolled Oats", "Milk", "Banana", "Honey", "Berries"],
        preparationTime: "10 mins"
    },
    {
        name: "Grilled Salmon",
        ingredients: ["Salmon Fillet", "Lemon", "Black Pepper", "Asparagus"],
        preparationTime: "20 mins"
    },
    {
        name: "Boiled Eggs with Toast",
        ingredients: ["Eggs", "Whole Wheat Bread", "Black Pepper"],
        preparationTime: "8 mins"
    }
];

let nutrition = [
    {
        name: "Chicken Salad",
        calories: 350,
        protein: 30,
        carbs: 10,
        fat: 12
    },
    {
        name: "Vegetable Soup",
        calories: 180,
        protein: 6,
        carbs: 28,
        fat: 4
    },
    {
        name: "Oatmeal with Fruits",
        calories: 280,
        protein: 10,
        carbs: 48,
        fat: 5
    },
    {
        name: "Grilled Salmon",
        calories: 420,
        protein: 38,
        carbs: 5,
        fat: 22
    },
    {
        name: "Boiled Eggs with Toast",
        calories: 240,
        protein: 16,
        carbs: 22,
        fat: 9
    },
    {
        name: "Greek Yogurt",
        calories: 120,
        protein: 15,
        carbs: 8,
        fat: 3
    },
    {
        name: "Apple with Peanut Butter",
        calories: 210,
        protein: 5,
        carbs: 26,
        fat: 10
    }
];

let healthGoals = {
    calories: 2000,
    protein: 65,
    carbs: 220,
    fat: 60
};

let dailyFoodIntake = [
    {
        id: 1731900000000,
        recipeName: "Oatmeal with Fruits",
        calories: 280,
        protein: 10,
        carbs: 48,
        fat: 5
    },
    {
        id: 1731900100000,
        recipeName: "Chicken Salad",
        calories: 350,
        protein: 30,
        carbs: 10,
        fat: 12
    }
];

function sayHello() {
    return "Hello, " + loggedInUser.fullName + "!";
}

function add(a, b) {
    return (+a) + (+b);
}

function validateForm() {
    let calories = document.getElementById("goalCalories").value;
    let protein = document.getElementById("goalProtein").value;
    let carbs = document.getElementById("goalCarbs").value;
    let fat = document.getElementById("goalFat").value;

    if (calories.length === 0 || protein.length === 0 || carbs.length === 0 || fat.length === 0) {
        alert("Please fill in all four goal targets!");
        return false;
    }
    else if ((+calories) <= 0 || (+protein) <= 0 || (+carbs) <= 0 || (+fat) <= 0) {
        alert("All goals must be positive numbers greater than 0!");
        return false;
    }

    return true;
}

function myFunction() {
    console.log("myFunction called: checking system health");
    alert("Health Dashboard status is active and running normally!");
    return true;
}

function runDebugger() {
    console.log("Entering debugger for state inspection...");
    debugger;
    return true;
}

function formatDecimal(num) {
    let str = num.toString();
    let dot = str.indexOf(".");

    if (dot !== -1) {
        return str.slice(0, dot + 2);
    }

    return str;
}

function calculatePercent(eaten, goal) {
    if ((+goal) <= 0) {
        return "0";
    }

    let ratio = ((+eaten) * 100) / (+goal);
    return formatDecimal(ratio);
}

function findNutrition(recipeName) {
    let target = recipeName.toLowerCase();
    let i = 0;

    while (i < nutrition.length) {
        if (nutrition[i].name.toLowerCase() === target) {
            return nutrition[i];
        }

        i++;
    }

    return null;
}

function getIngredientsText(recipe) {
    if (Array.isArray(recipe.ingredients)) {
        return recipe.ingredients.join(", ");
    }

    return recipe.ingredients.toString();
}

function verifyInitialData() {
    let index = 0;

    if (recipes.length > 0) {
        do {
            console.log("Verified recipe index: " + index.toString() + " - " + recipes[index].name);
            index++;
        }
        while (index < recipes.length);
    }
}

function makeElement(tag, text) {
    let elem = document.createElement(tag);
    elem.innerHTML = text;
    return elem;
}

function makeRecipeCard(recipe, nutritionData, showDetails) {
    let card = document.createElement("div");
    card.className = "recipe-card";

    card.addEventListener("mouseover", function () {
        this.style.backgroundColor = "#eafaf1";
    });

    card.appendChild(makeElement("h3", recipe.name));

    if (showDetails) {
        card.appendChild(makeElement("p", "Ingredients: " + getIngredientsText(recipe)));
        card.appendChild(makeElement("p", "Preparation Time: " + recipe.preparationTime));
    }

    if (nutritionData) {
        card.appendChild(makeElement("p", "Calories: " + nutritionData.calories.toString() + " kcal"));
        card.appendChild(makeElement("p", "Protein: " + nutritionData.protein.toString() + " g"));
        card.appendChild(makeElement("p", "Carbs: " + nutritionData.carbs.toString() + " g"));
        card.appendChild(makeElement("p", "Fat: " + nutritionData.fat.toString() + " g"));
    }
    else {
        let msg = makeElement("p", "Nutrition information not available");
        msg.style.color = "#c0392b";
        card.appendChild(msg);
    }

    return card;
}

function makeProgressBar(label, eaten, goal, unit) {
    let percentStr = calculatePercent(eaten, goal);
    let percentNum = +percentStr;

    let item = document.createElement("div");
    item.className = "progress-item";

    let text = label + ": " + eaten.toString() + " / " + goal.toString() + " " + unit + " (" + percentStr + "%)";

    if (percentNum > 100) {
        text = text + " - goal exceeded";
    }

    item.appendChild(makeElement("p", text));

    let bar = document.createElement("div");
    bar.className = "progress-bar";

    let fill = document.createElement("div");
    fill.className = "progress-fill";

    if (percentNum > 100) {
        fill.style.width = "100%";
        fill.style.backgroundColor = "#e74c3c";
    }
    else {
        fill.style.width = percentStr + "%";
        fill.style.backgroundColor = "#27ae60";
    }

    bar.appendChild(fill);
    item.appendChild(bar);

    return item;
}

function showOverview() {
    document.getElementById("welcomeText").innerHTML = sayHello();
    document.getElementById("overviewWelcome").innerHTML = sayHello() + " Here is your health summary for today.";

    let recipesWithNutrition = 0;

    for (let i = 0; i < recipes.length; i++) {
        if (findNutrition(recipes[i].name)) {
            recipesWithNutrition++;
        }
    }

    let caloriesToday = 0;

    for (let food of dailyFoodIntake) {
        caloriesToday = add(caloriesToday, food.calories);
    }

    document.getElementById("cardGoalCalories").innerHTML = healthGoals.calories.toString() + " kcal";
    document.getElementById("cardEatenCalories").innerHTML = formatDecimal(caloriesToday);
    document.getElementById("cardTotalRecipes").innerHTML = recipes.length.toString();
    document.getElementById("cardRecipesWithNutrition").innerHTML = recipesWithNutrition.toString();

    let box = document.getElementById("savedGoalsBox");
    box.innerHTML = "";

    box.appendChild(makeElement("p", "Calories: " + healthGoals.calories.toString() + " kcal"));
    box.appendChild(makeElement("p", "Protein: " + healthGoals.protein.toString() + " g"));
    box.appendChild(makeElement("p", "Carbohydrates: " + healthGoals.carbs.toString() + " g"));
    box.appendChild(makeElement("p", "Fat: " + healthGoals.fat.toString() + " g"));
}

function fillGoalForm() {
    document.getElementById("goalCalories").value = healthGoals.calories;
    document.getElementById("goalProtein").value = healthGoals.protein;
    document.getElementById("goalCarbs").value = healthGoals.carbs;
    document.getElementById("goalFat").value = healthGoals.fat;
}

function saveGoals() {
    let cal = document.getElementById("goalCalories").value;
    let pro = document.getElementById("goalProtein").value;
    let carb = document.getElementById("goalCarbs").value;
    let fat = document.getElementById("goalFat").value;

    healthGoals.calories = +cal;
    healthGoals.protein = +pro;
    healthGoals.carbs = +carb;
    healthGoals.fat = +fat;

    let msg = document.getElementById("goalMessage");
    msg.innerHTML = "Goals saved successfully!";
    msg.style.color = "#1e8449";

    alert("Health goals updated successfully!");
    console.log("New health goals saved:", healthGoals);

    updateAll();
}

function showNutritionCards() {
    let box = document.getElementById("nutritionCards");
    let otherBox = document.getElementById("otherFoodsBox");

    box.innerHTML = "";
    otherBox.innerHTML = "";

    if (recipes.length === 0 && nutrition.length === 0) {
        box.innerHTML = "No recipes or nutrition information available yet.";
        return;
    }

    for (let i = 0; i < recipes.length; i++) {
        let nutritionData = findNutrition(recipes[i].name);
        box.appendChild(makeRecipeCard(recipes[i], nutritionData, false));
    }

    let otherList = document.createElement("div");
    otherList.className = "card-list";

    let otherCount = 0;

    for (let i = 0; i < nutrition.length; i++) {
        let hasRecipe = false;
        let nutName = nutrition[i].name.toLowerCase();

        for (let j = 0; j < recipes.length; j++) {
            if (recipes[j].name.toLowerCase() === nutName) {
                hasRecipe = true;
                break;
            }
        }

        if (hasRecipe === false) {
            otherList.appendChild(makeRecipeCard({ name: nutrition[i].name }, nutrition[i], false));
            otherCount++;
        }
    }

    if (otherCount > 0) {
        let otherTitle = makeElement("h3", "Other Foods in the Nutrition Database");
        otherTitle.style.margin = "30px 0 15px 0";
        otherTitle.style.color = "#1e8449";

        otherBox.appendChild(otherTitle);
        otherBox.appendChild(otherList);
    }
}

function fillRecipeDropdown() {
    let select = document.getElementById("recipeSelect");
    select.innerHTML = "";

    let defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.innerHTML = "Select a recipe";
    select.appendChild(defaultOption);

    let hiddenCount = 0;

    for (let i = 0; i < recipes.length; i++) {
        let nutritionData = findNutrition(recipes[i].name);

        if (nutritionData) {
            let option = document.createElement("option");
            option.value = recipes[i].name;
            option.innerHTML = recipes[i].name + " (" + nutritionData.calories.toString() + " kcal)";
            select.appendChild(option);
        }
        else {
            hiddenCount++;
        }
    }

    let note = document.getElementById("selectNote");

    if (hiddenCount > 0) {
        note.innerHTML = hiddenCount.toString() + " recipe(s) hidden due to missing nutrition info.";
    }
    else {
        note.innerHTML = "";
    }
}

function markAsConsumed() {
    let recipeName = document.getElementById("recipeSelect").value;

    if (recipeName.length === 0) {
        alert("Please select a recipe first!");

        let msg = document.getElementById("consumeMessage");
        msg.innerHTML = "Please select a recipe first.";
        msg.style.color = "#c0392b";

        return;
    }

    let nutritionData = findNutrition(recipeName);

    if (!nutritionData) {
        alert("Nutrition information not available for this recipe.");
        return;
    }

    let newEntry = {
        id: Date.now(),
        recipeName: recipeName,
        calories: nutritionData.calories,
        protein: nutritionData.protein,
        carbs: nutritionData.carbs,
        fat: nutritionData.fat
    };

    dailyFoodIntake.push(newEntry);

    let msg = document.getElementById("consumeMessage");
    msg.innerHTML = recipeName + " added to today's summary.";
    msg.style.color = "#1e8449";

    alert(recipeName + " added to your daily summary!");
    console.log("Added food intake with Date.now() id:", newEntry.id.toString());

    updateAll();
}

function undoLastFood() {
    if (dailyFoodIntake.length > 0) {
        let removedItem = dailyFoodIntake.pop();

        alert("Removed last food item: " + removedItem.recipeName);
        console.log("Popped last food entry:", removedItem);

        let msg = document.getElementById("consumeMessage");
        msg.innerHTML = "Removed " + removedItem.recipeName + " from today's list.";
        msg.style.color = "#1e8449";

        updateAll();
    }
    else {
        alert("No food entries available to remove!");
    }
}

function removeFood(foodId) {
    let newList = [];

    for (let i = 0; i < dailyFoodIntake.length; i++) {
        if (dailyFoodIntake[i].id !== foodId) {
            newList.push(dailyFoodIntake[i]);
        }
    }

    dailyFoodIntake = newList;

    let msg = document.getElementById("consumeMessage");
    msg.innerHTML = "Food removed from today's list.";
    msg.style.color = "#1e8449";

    alert("Food removed from daily summary.");

    updateAll();
}

function showDailySummary() {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    dailyFoodIntake.forEach(function (item) {
        totalCalories = add(totalCalories, item.calories);
        totalProtein = add(totalProtein, item.protein);
        totalCarbs = add(totalCarbs, item.carbs);
        totalFat = add(totalFat, item.fat);
    });

    console.log("Total calories consumed today:", totalCalories.toString());

    document.getElementById("totalCalories").innerHTML = formatDecimal(totalCalories) + " kcal";
    document.getElementById("totalProtein").innerHTML = formatDecimal(totalProtein) + " g";
    document.getElementById("totalCarbs").innerHTML = formatDecimal(totalCarbs) + " g";
    document.getElementById("totalFat").innerHTML = formatDecimal(totalFat) + " g";

    let progressBox = document.getElementById("progressBox");
    progressBox.innerHTML = "";

    progressBox.appendChild(makeProgressBar("Calories", totalCalories, healthGoals.calories, "kcal"));
    progressBox.appendChild(makeProgressBar("Protein", totalProtein, healthGoals.protein, "g"));
    progressBox.appendChild(makeProgressBar("Carbohydrates", totalCarbs, healthGoals.carbs, "g"));
    progressBox.appendChild(makeProgressBar("Fat", totalFat, healthGoals.fat, "g"));

    let foodList = document.getElementById("foodList");
    foodList.innerHTML = "";

    if (dailyFoodIntake.length === 0) {
        foodList.innerHTML = "No food has been added today.";
        return;
    }

    for (let i = 0; i < dailyFoodIntake.length; i++) {
        let food = dailyFoodIntake[i];

        let item = document.createElement("div");
        item.className = "data-item";

        item.appendChild(makeElement("h3", food.recipeName));

        item.appendChild(makeElement("p",
            "Calories: " + food.calories.toString() + " kcal | Protein: " + food.protein.toString() +
            " g | Carbs: " + food.carbs.toString() + " g | Fat: " + food.fat.toString() ));

        let removeButton = document.createElement("button");
        removeButton.className = "delete-btn";
        removeButton.innerHTML = "Remove";

        removeButton.onclick = function () {
            removeFood(food.id);
        };

        item.appendChild(removeButton);
        foodList.appendChild(item);
    }
}

function filterRecipes() {
    let searchInput = document.getElementById("searchName").value;
    let searchText = searchInput.toLowerCase();

    let maxCalories = document.getElementById("maxCalories").value;
    let minProtein = document.getElementById("minProtein").value;
    let maxCarbs = document.getElementById("maxCarbs").value;
    let maxFat = document.getElementById("maxFat").value;

    let results = document.getElementById("finderResults");
    results.innerHTML = "";

    let matchCount = 0;

    for (let i = 0; i < recipes.length; i++) {
        let recipe = recipes[i];
        let nutritionData = findNutrition(recipe.name);

        if (!nutritionData) {
            continue;
        }

        if (searchText.length > 0 && recipe.name.toLowerCase().indexOf(searchText) === -1) {
            continue;
        }

        if (maxCalories.length > 0 && (+nutritionData.calories) > (+maxCalories)) {
            continue;
        }

        if (minProtein.length > 0 && (+nutritionData.protein) < (+minProtein)) {
            continue;
        }

        if (maxCarbs.length > 0 && (+nutritionData.carbs) > (+maxCarbs)) {
            continue;
        }

        if (maxFat.length > 0 && (+nutritionData.fat) > (+maxFat)) {
            continue;
        }

        results.appendChild(makeRecipeCard(recipe, nutritionData, true));
        matchCount++;
    }

    let countText = document.getElementById("finderCount");

    if (matchCount === 0) {
        countText.innerHTML = "";
        results.innerHTML = "No healthy recipes found.";
    }
    else {
        countText.innerHTML = matchCount.toString() + " recipe(s) found.";
    }
}

function clearFilters() {
    document.getElementById("searchName").value = "";
    document.getElementById("maxCalories").value = "";
    document.getElementById("minProtein").value = "";
    document.getElementById("maxCarbs").value = "";
    document.getElementById("maxFat").value = "";

    filterRecipes();
}

function showSection(sectionId) {
    console.log("Navigating to section: " + sectionId);

    let secOverview = document.getElementById("overview");
    let secGoals = document.getElementById("goals");
    let secNutrition = document.getElementById("nutrition");
    let secSummary = document.getElementById("summary");
    let secFinder = document.getElementById("finder");

    secOverview.style.display = "none";
    secGoals.style.display = "none";
    secNutrition.style.display = "none";
    secSummary.style.display = "none";
    secFinder.style.display = "none";

    document.getElementById("navOverview").style.backgroundColor = "transparent";
    document.getElementById("navGoals").style.backgroundColor = "transparent";
    document.getElementById("navNutrition").style.backgroundColor = "transparent";
    document.getElementById("navSummary").style.backgroundColor = "transparent";
    document.getElementById("navFinder").style.backgroundColor = "transparent";

    switch (sectionId) {
        case "overview":
            secOverview.style.display = "block";
            document.getElementById("navOverview").style.backgroundColor = "#145a32";
            showOverview();
            break;

        case "goals":
            secGoals.style.display = "block";
            document.getElementById("navGoals").style.backgroundColor = "#145a32";
            fillGoalForm();
            break;

        case "nutrition":
            secNutrition.style.display = "block";
            document.getElementById("navNutrition").style.backgroundColor = "#145a32";
            showNutritionCards();
            break;

        case "summary":
            secSummary.style.display = "block";
            document.getElementById("navSummary").style.backgroundColor = "#145a32";
            showDailySummary();
            break;

        case "finder":
            secFinder.style.display = "block";
            document.getElementById("navFinder").style.backgroundColor = "#145a32";
            filterRecipes();
            break;

        default:
            secOverview.style.display = "block";
            document.getElementById("navOverview").style.backgroundColor = "#145a32";
            showOverview();
            break;
    }
}

function updateAll() {
    showOverview();
    fillGoalForm();
    showNutritionCards();
    fillRecipeDropdown();
    showDailySummary();
    filterRecipes();
}

function startDashboard() {
    console.log("Starting Health Dashboard...");

    let headerTitle = document.querySelector("header h2");

    if (headerTitle) {
        headerTitle.style.color = "#1e8449";
    }

    let sidebarElem = document.querySelector(".sidebar");

    if (sidebarElem) {
        console.log("Sidebar querySelector confirmed.");
    }

    verifyInitialData();

    document.getElementById("navOverview").onclick = function () {
        showSection("overview");
    };

    document.getElementById("navGoals").onclick = function () {
        showSection("goals");
    };

    document.getElementById("navNutrition").onclick = function () {
        showSection("nutrition");
    };

    document.getElementById("navSummary").onclick = function () {
        showSection("summary");
    };

    document.getElementById("navFinder").onclick = function () {
        showSection("finder");
    };

    document.getElementById("logoutBtn").onclick = function () {
        alert("You have logged out.");
    };

    document.getElementById("goalForm").onsubmit = function () {
        if (validateForm()) {
            saveGoals();
        }

        return false;
    };

    document.getElementById("consumeBtn").onclick = function () {
        markAsConsumed();
    };

    let popBtn = document.getElementById("popBtn");

    if (popBtn) {
        popBtn.onclick = function () {
            undoLastFood();
        };
    }

    document.getElementById("recipeSelect").addEventListener("change", function () {
        console.log("Recipe select changed to: " + this.value);
    });

    document.getElementById("searchName").addEventListener("keyup", function () {
        filterRecipes();
    });

    document.getElementById("finderForm").onsubmit = function () {
        filterRecipes();
        return false;
    };

    document.getElementById("clearBtn").onclick = function () {
        clearFilters();
    };

    updateAll();
    showSection("overview");
}
function logout() {
    window.location.href = "login.html";
}

window.addEventListener("load", function () {
    console.log("Window load event fired: calling startDashboard()");
    startDashboard();
});

