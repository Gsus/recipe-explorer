import RecipeCard from "./RecipeCard"
import Categories from "./Categories"
import type { RecipeData, DietOptions } from "./types"
import { useState } from "react"

type RecipesProps = { recipes: RecipeData[] }

const Recipes = ({ recipes }: RecipesProps) => {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietOptions>("all");
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);
  const [isShowingBookmarks, setIsShowingBookmarks] = useState(false);
  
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

  // Defines what list to show based on if bookmarks are being shown or not.
  const visibleRecipes = isShowingBookmarks
  ? recipes.filter((recipe) => savedRecipes.includes(recipe.id))
  : results;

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

  const toggleBookmarks = () => {
    setIsShowingBookmarks((prev) => !prev);
  }

  return (
    <div>
      {/* Searchbar */}
      {!isShowingBookmarks && (
        <>
          <input
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          type="search"
          name="filter"
          id="filter"
          className="border"
          />
          <Categories setDiet={setDiet}/>
        </>
      )}

      <button 
        onClick={() => setIsShowingBookmarks(false)}
        aria-pressed={!isShowingBookmarks}
        className="p-2 border"
      >
        Browse
      </button>
      <button 
        onClick={() => setIsShowingBookmarks(true)}
        aria-pressed={isShowingBookmarks}
        className="p-2 border"
      >
        Saved
      </button>

      {/* In case nothing is bookmarked / left */}
      {savedRecipes.length <= 0 && isShowingBookmarks && (
        <div>
          <p className="text-sm">No bookmarks to show</p>
          <button 
            onClick={() => {
              resetQueries();
              setIsShowingBookmarks(false);
            }}
            className="no-underline hover:underline"
          >
            Go back to browsing
          </button>
        </div>
        )
      }

      <p>Total recipes: {visibleRecipes.length}</p>
      
      {/* If no matches during filtering */}
      {!isShowingBookmarks && results.length <= 0 && (
        <div className="my-2">
          <p>Unfortunately, there's no result with the current filters</p>
          <button className="rounded-full bg-green-200 py-2 px-4 m-2 min-w-12" onClick={() => resetQueries()}>
            Reset filters
          </button>
        </div>
      )}

      {/* Actual results */}
      {visibleRecipes.map((recipe) => (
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