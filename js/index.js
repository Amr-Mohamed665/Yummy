"use strict";

function Meal(id, name, thumb) {
  this.id = id;
  this.name = name;
  this.thumb = thumb;
}

async function loadMeals() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  const data = await res.json();

  const mealShown = data.meals.slice(0, 20);
  displayMeals(mealShown);
}

function displayMeals(meals) {
  const container = document.getElementById("mealContainer");
  container.innerHTML = "";

  meals.forEach((m) => {
    const meal = new Meal(m.idMeal, m.strMeal, m.strMealThumb);

    container.innerHTML += `
      <div class="col-md-3 ">
        <div class="meal-card" onclick="goToMeal(${meal.id})">
          <img src="${meal.thumb}" alt="${meal.name}">
          <div class="overlay">
            <h3>${meal.name}</h3>
          </div>
        </div>
      </div>
    `;
  });
}

function goToMeal(id) {
  window.location.href = "meal-details.html?id=" + id;
}

loadMeals();
