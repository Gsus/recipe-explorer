import RecipeCard from "./RecipeCard"
import Categories from "./Categories"
import type { RecipeData, DietOptions } from "./types"
import { useState } from "react"

type RecipesProps = { recipes: RecipeData[] }

const Recipes = ({ recipes }: RecipesProps) => {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietOptions>("all");
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);
  
  const searchTerm = query.trim().toLowerCase();

  // From a UX Experience perspective, people will prioritize dietary restrictions first, and IF they have something specific in mind, they will use the search bar.
  // So check for diet first.

  // If "All" is selected, don't filter by diet. Otherwise, start filtering.
  const getFilteredByDiet = (): RecipeData[] => {
    if (diet !== "all") {
      let filteredByDiet = recipes.filter((recipe) => {
        // Find out if the diet in the state can be found in the given recipe (and in the case of vegetarian being selected, include vegans)
        return recipe.diet.some((restriction) =>(diet === "vegetarian" && restriction === "vegan") || diet === restriction);
      });
      
      return filteredByDiet;
    }
    // If "all" is selected, just return all recipes then.
    return recipes;
  }

  // 1st filter: Diet
  let filtered: RecipeData[] = getFilteredByDiet();
  console.log("Filtered after diet filtering:", filtered)

  // 2nd filter
  // Filter by title, ingredient (search bar), and diet (button selector)
  let results = filtered.filter((recipe) => {
    // Filter by title
    if (recipe.title.toLowerCase().includes(searchTerm)) return true;
    // Filter by ingredient
    return recipe.ingredients.some((ingredient) =>
      ingredient.trim().toLowerCase().includes(searchTerm)
    );
  })

  // Reset states if no matches
  const resetQueries = (): void => {
    setQuery("");
    setDiet("all");
  }

  // Save recipe id in Bookmarks (avoids copying the entire array and works with existing data)
  const saveRecipe = (recipe: RecipeData) => {
    console.log("clicked card", recipe);
    setSavedRecipes((current) =>
    current.includes(recipe.id)
    ? current.filter((item) => item !== recipe.id) // if it includes the id, take it away
    : [...current, recipe.id]); // if it doesn't, add it
  }

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        type="search"
        name="filter"
        id="filter"
        className="border"
      ></input>

      {/* Testing controlled input*/}
      {`Query: ${query}`}

      <Categories setDiet={setDiet}/>

      <p>Total recipes: {results.length}</p>
      
      {/* If no matches during filtering */}
      {results.length <= 0 && (
        <div className="my-2">
          <p>Unfortunately, there's no result with the current filters</p>
          <button className="rounded-full bg-green-200 py-2 px-4 m-2 min-w-12" onClick={() => resetQueries()}>
            Reset filters
          </button>
        </div>
      )}
      
      {/* Just to keep track of the current saved recipes */}
      {savedRecipes.map((recipeID) => <p>{recipeID}</p>)}

      {/* Actual results */}
      {results.map((recipe) => (
        <RecipeCard
          id={recipe.id}
          category={recipe.category}
          key={recipe.id}
          title={recipe.title}
          image={recipe.image}
          imageAlt={recipe.imageAlt}
          minutes={recipe.minutes}
          servings={recipe.servings}
          ingredients={recipe.ingredients}
          steps={recipe.steps}
          description={recipe.description}
          diet={recipe.diet}
          recipe={recipe}
          saveRecipe={saveRecipe}
          isSaved={savedRecipes.includes(recipe.id)}
        />
      ))}
    </div>
  )
}

export default Recipes