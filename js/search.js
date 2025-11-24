"use strict";

const searchNameInput = document.getElementById("searchName");
const searchLetterInput = document.getElementById("searchLetter");
const resultsContainer = document.getElementById("searchResults");

searchNameInput.addEventListener("input", async () => {
  const name = searchNameInput.value.trim();
  searchLetterInput.value = "";

  if (!name) {
    resultsContainer.innerHTML = "";
    return;
  }

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
      name
    )}`
  );
  const data = await res.json();

  displayMeals(data.meals);
});

searchLetterInput.addEventListener("input", async () => {
  const letter = searchLetterInput.value.trim();
  searchNameInput.value = "";

  if (!letter || letter.length > 1) {
    resultsContainer.innerHTML = "";
    return;
  }

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${encodeURIComponent(
      letter
    )}`
  );
  const data = await res.json();

  displayMeals(data.meals);
});

function displayMeals(meals) {
  if (!meals || meals.length === 0) {
    resultsContainer.innerHTML = `
      <div class="col-12 text-center text-muted">No meals found.</div>
    `;
    return;
  }

  meals = meals.slice(0, 20);

  resultsContainer.innerHTML = "";

  for (let i = 0; i < meals.length; i++) {
    const meal = meals[i];
    const href = `meal-details.html?id=${meal.idMeal}`;

    resultsContainer.innerHTML += `
      <div class="  col-md-3  ">
        <a class="meal-link" href="${href}">
          <div class="meal-card position-relative overflow-hidden">

            <img src="${meal.strMealThumb}" class="w-100" alt="${meal.strMeal}">
            
            <div class="info-overlay d-flex justify-content-center align-items-center">
              <h5 class="text-center">${meal.strMeal}</h5>
            </div>

          </div>
        </a>
      </div>
    `;
  }
}
