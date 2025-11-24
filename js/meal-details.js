"use strict";

var API = "https://www.themealdb.com/api/json/v1/1/";

function getMealIdFromURL() {
  var params = new URLSearchParams(window.location.search);
  return params.get("id");
}

async function loadMealDetails() {
  var mealId = getMealIdFromURL();
  var container = document.getElementById("mealDetailContainer");

  if (!mealId) {
    container.innerHTML = "<p>No meal ID provided.</p>";
    return;
  }

  var res = await fetch(API + "lookup.php?i=" + mealId);

  if (!res.ok) {
    container.innerHTML = "<p>Meal not found.</p>";
    return;
  }

  var data = await res.json();

  if (!data.meals || data.meals.length === 0) {
    container.innerHTML = "<p>Meal not found.</p>";
    return;
  }

  var meal = data.meals[0];

  container.innerHTML =
    '<div class="col-md-3 image-holder d-flex flex-column justify-content-center align-items-start">' +
    '<img class="meal-image" src="' +
    meal.strMealThumb +
    '" alt="' +
    meal.strMeal +
    '">' +
    '<h3 class="meal-title">' +
    meal.strMeal +
    "</h3>" +
    "</div>" +
    '<div class="meal-details pt-0 mt-0">' +
    '<div class="section-title pb-3 pt-0 mt-0">Instructions</div>' +
    '<p class="text-white">' +
    meal.strInstructions +
    "</p>" +
    '<div class="meal-info">Area: <span>' +
    meal.strArea +
    "</span></div>" +
    '<div class="meal-info">Category: <span>' +
    meal.strCategory +
    "</span></div>" +
    '<div class="section-title2">Recipies:</div>' +
    '<ul class="ingredients-list">' +
    generateIngredients(meal) +
    "</ul>" +
    '<div class="section-title2 mb-2">Tags:</div>' +
    generateTags(meal.strTags) +
    '<div class="bottom-buttons mt-0 pt-0">' +
    '<button class="btn btn-success" id="sourceBtn">Source</button>' +
    '<button class="btn btn-danger" id="youtubeBtn">YouTube</button>' +
    "</div>" +
    "</div>";

  setupBottomButtons(meal);
}

function generateIngredients(meal) {
  var ing = "";
  for (var i = 1; i <= 20; i++) {
    var ingredient = meal["strIngredient" + i];
    var measure = meal["strMeasure" + i];

    if (ingredient && ingredient.trim() !== "") {
      ing += "<li>" + ingredient + " - " + measure + "</li>";
    }
  }
  return ing;
}

function generateTags(tags) {
  if (!tags) return '<span class="text-muted">No tags</span>';

  var list = tags.split(",");
  var result = "";
  for (var i = 0; i < list.length; i++) {
    var tag = list[i].trim();
    result +=
      '<span class="badge bg-info text-dark mb-2 me-2">' + tag + "</span>";
  }
  return result;
}

function setupBottomButtons(meal) {
  var youtubeBtn = document.getElementById("youtubeBtn");
  if (meal.strYoutube) {
    youtubeBtn.classList.remove("d-none");
    youtubeBtn.addEventListener("click", function () {
      window.open(meal.strYoutube, "_blank");
    });
  } else {
    youtubeBtn.classList.add("d-none");
  }

  var sourceBtn = document.getElementById("sourceBtn");
  if (meal.strSource) {
    sourceBtn.classList.remove("d-none");
    sourceBtn.addEventListener("click", function () {
      window.open(meal.strSource, "_blank");
    });
  } else {
    sourceBtn.classList.add("d-none");
  }
}

window.addEventListener("load", function () {
  loadMealDetails();
});
