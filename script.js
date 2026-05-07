const searchBox = document.querySelector(".searchBox")
const searchBtn = document.querySelector(".searchBtn")
const recipeContainer = document.querySelector(".recipe-container")


// for popup
const recipeDetailsContent = document.querySelector(".recipe-details-content")
const recipeCloseBtn = document.querySelector(".recipe-close-btn")






// second step
const fetchRecipes = async (query) => {
    recipeContainer.innerHTML = "<h2>fetching recipes......</h2>"

    try {
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        const response = await data.json()


        // third step
        recipeContainer.innerHTML = ""
        response.meals.forEach(meal => {
            const recipeDiv = document.createElement("div")
            recipeDiv.classList.add("recipe")
            recipeDiv.innerHTML = ` <img src= "${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p> <span>${meal.strArea} Dish</span></p>
        <p> Belongs To <span>${meal.strCategory} </span> Category </p>
        
        
        
        `

            const button = document.createElement("button")
            button.textContent = "View Recipe"
            recipeDiv.appendChild(button)


            // button popup

            button.addEventListener("click", () => {
                openRecipePopup(meal)
            })





            recipeContainer.appendChild(recipeDiv)
        })
    }
    catch (error) {

        recipeContainer.innerHTML = "<h2> Error in fetching recipes......</h2>"
    }

    // console.log(response)
}

// funtion to fetchingredients and measurement

const fetchIngredients = (meal) => {
    let IngredientsList = ""

    for (let i = 1; i <= 20; i++) {
        const Ingredients = meal[`strIngredient${i}`]
        if (Ingredients) {
            const measure = meal[`strMeasure${i}`]
            IngredientsList += `<li>${measure} ${Ingredients}</li>`
        } else {
            break
        }
    }
    return IngredientsList

}

const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingredients:</h3>
    <ul class="ingredientList">${fetchIngredients(meal)}</ul>
      <div  class="recipeInstructions">
        <h3>Instruction:</h3>
        <p>${meal.strInstructions}</p>
    </div>
    `
    recipeDetailsContent.parentElement.style.display = "block"
}


// close btn

recipeCloseBtn.addEventListener("click", () => {
    recipeDetailsContent.parentElement.style.display = "none"
})



// first step
searchBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const searchInput = searchBox.value.trim()
    if (!searchInput) {
        recipeContainer.innerHTML = `<h2>Type the meal in the search box.</h2>`
        return
    }
    fetchRecipes(searchInput)
    // console.log("button clicked")
})