"use strict";

async function loadAreas() {
  const container = document.getElementById("areasContainer");
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  const data = await res.json();
  if (!data || !data.meals) {
    container.innerHTML = "No areas found";
    return;
  }

  container.innerHTML = "";
  for (let i = 0; i < data.meals.length; i++) {
    const areaName = data.meals[i].strArea;
    const href = `area-meals.html?area=${encodeURIComponent(areaName)}`;

    container.innerHTML += `
      <div class=" col-md-3 ">
         <a class="area-link" href="${href}">
          <div class="area-card p-4 d-flex justify-content-center align-items-center flex-column">
            <i class="  house-icon  fa-solid fa-house-laptop "></i>
            <div class="area-name text-center pt-2 "><h4 class="text-center">${areaName}</h4></div>
          </div>
        </a>
      </div>
    `;
  }
}

loadAreas();
