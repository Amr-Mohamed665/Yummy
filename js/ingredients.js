"use strict";

const container = document.getElementById("ingredientsContainer");

const request = new XMLHttpRequest();

request.open("GET", "https://www.themealdb.com/api/json/v1/1/list.php?i=list");

request.onload = function () {
  if (request.status === 200) {
    const data = JSON.parse(request.responseText);

    const ingredients = data.meals;

    for (let i = 0; i < 20; i++) {
      const ing = ingredients[i];

      const name = ing.strIngredient;
      const desc = ing.strDescription || "No description available.";
      const href = `ingredient-meals.html?ingredient=${encodeURIComponent(
        name
      )}`;

      container.innerHTML += `
        <div class="col-md-3 d-flex ">
          <a class="ingredient-link w-100 text-decoration-none" href="${href}">
            <div class="ingredient-card bg-black w-100">
              <div>
                <i class="drum-stick fa-solid fa-drumstick-bite text-white fs-1 pt-5 py-0 m-0"></i>
              </div>

              <div class="ingredient-name fs-3 text-white  p-0 m-0">
                ${name}
              </div>

              <div class="ingredient-desc text-center text-white  mt-1">
                ${desc.substring(0, 127)}
              </div>

            </div>
          </a>
        </div>
      `;
    }
  }
};

request.send();
