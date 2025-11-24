"use strict";

const ingParams = new URLSearchParams(window.location.search);
const ingredient = ingParams.get("ingredient");
document.getElementById("ingredientTitle").textContent = ingredient;

const container = document.getElementById("mealsContainer");

async function loadIngredientMeals() {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
      ingredient
    )}`
  );
  const data = await res.json();
  if (!data || !data.meals) {
    container.innerHTML = "No meals found";
    return;
  }

  const meals = data.meals.slice(0, 20);

  container.innerHTML = "";
  for (let i = 0; i < data.meals.length; i++) {
    const meal = meals[i];
    const href = `meal-details.html?id=${meal.idMeal}`;
    container.innerHTML += `
      <div class=" col-md-3 ">
        <a class="meal-link" href="${href}">
          <div class="meal-card">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="info-overlay">
            <h5>${meal.strMeal}</h5>
            
            </div>
          </div>
        </a>
      </div>
    `;
  }
}

loadIngredientMeals();
