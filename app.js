let main = document.getElementById("main");
let mealSelect = document.getElementById("mealSelect");
let recipes = [];

async function getData() {
  let res = await fetch("https://dummyjson.com/recipes?limit=100");
  let data = await res.json();
  recipes = data.recipes;

 
  let mealTypes = [];

  for (let i = 0; i < recipes.length; i++) {
    let types = recipes[i].mealType; // 
    for (let j = 0; j < types.length; j++) {
      if (!mealTypes.includes(types[j])) {
        mealTypes.push(types[j]);
      }
    }
  }

  for (let i = 0; i < mealTypes.length; i++) {
    mealSelect.innerHTML += `<option value="${mealTypes[i]}">${mealTypes[i]}</option>`;
  }

  showRecipes(recipes);
}


function showRecipes(list) {
  main.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    main.innerHTML += `
      <div class = "card">
        <h4 class = "title">${list[i].name}</h4>
        <img src="${list[i].image}" >
        <p>${list[i].mealType.join(", ")}</p>
      </div>
      
    `;
  }
}

mealSelect.onchange = () => {
  let selected = mealSelect.value;
  if (selected === "all") {
    showRecipes(recipes);
  } else {
    let filtered = [];
    for (let i = 0; i < recipes.length; i++) {
      if (recipes[i].mealType.includes(selected)) {
        filtered.push(recipes[i]);
      }
    }
    showRecipes(filtered);
  }
};

getData();

