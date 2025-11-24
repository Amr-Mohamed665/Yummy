"use strict";

async function loadCategories() {
  const container = document.getElementById("categories");
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  const data = await res.json();
  if (!data || !data.categories) {
    container.innerHTML = "No categories found";
    return;
  }

  container.innerHTML = "";
  for (let i = 0; i < data.categories.length; i++) {
    const cat = data.categories[i];
    const href = `category-meals.html?category=${encodeURIComponent(
      cat.strCategory
    )}`;
    container.innerHTML += `
      <div class=" col-md-3">
        <a class="category-link" href="${href}">
          <div class="category-card">
            <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
            <div class="info-overlay d-flex justify-content-center align-content-center flex-column text-center">
            <h3>${cat.strCategory}</h3> 
            <p>${cat.strCategoryDescription.substring(0, 127)}</p>
            </div> 
          </div>
        </a>
      </div>
    `;
  }
}

loadCategories();
