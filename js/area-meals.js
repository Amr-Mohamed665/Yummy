"use strict";

const areaParams = new URLSearchParams(window.location.search);
const area = areaParams.get("area");
document.getElementById("areaTitle").textContent = area;

const container = document.getElementById("mealsContainer");

async function loadAreaMeals() {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(
      area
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
      <div class=" col-md-3">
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

loadAreaMeals();
