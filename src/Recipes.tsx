import RecipeCard from "./RecipeCard"
import Categories from "./Categories"
import type { RecipeData, DietOptions } from "./types"
import { useState, useEffect } from "react"

type RecipesProps = { recipes: RecipeData[] }

const Recipes = ({ recipes }: RecipesProps) => {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietOptions>("all");
  const [isShowingBookmarks, setIsShowingBookmarks] = useState(false);
  
  // Reach into storage and get the saved recipes (if any)
  const getLocalBookmarks = () => {
    let raw: string | null;
    try {
      // stringified array / object
      raw  = localStorage.getItem('saved-recipes');
      // if storage access is unavailable...
    } catch(e) {
      console.log("There's been an error with accesing local storage: ", e)
      // return an empty array and a flag to mark the local storage unavailable
      return { 
        id: [],
        unavailable: true
      };
    }
    // If storage IS available, check the data inside raw
    try {
      const parsed: unknown = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(parsed)) return {
        id: [],
        unavailable: false
      };

      let filteredIds = parsed.filter((id): id is string => {
        // if the id is a string and if it can be found in the given recipes
        return typeof id === 'string' && recipes.some((recipe) => recipe.id === id) 
      });

      return {
        id: [...new Set(filteredIds)], // removes duplicates
        unavailable: false
      }

      // if parsing fails 'cause of invalid JSON:
    } catch(e) {
      console.log("Data inside localstorage is not valid JSON... ", e)
      return { id: [], unavailable: false }
    }
  }

  const [initial] = useState(getLocalBookmarks);
  const [savedRecipes, setSavedRecipes] = useState<string[]>(initial.id);
  const [isUnavailable, setIsUnavailable] = useState<boolean>(initial.unavailable);

  useEffect(() => {
    if (isUnavailable) return;

    try {
      localStorage.setItem("saved-recipes", JSON.stringify(savedRecipes));
    } catch {
      setIsUnavailable(true);
    }
  }, [savedRecipes, isUnavailable]);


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
  // ...it's more of a Save and delete function, actually...
  const saveRecipe = (recipe: RecipeData) => {
    console.log("clicked card", recipe);
    setSavedRecipes((current) =>
    current.includes(recipe.id)
    ? current.filter((item) => item !== recipe.id) // if it includes the id, take it away
    : [...current, recipe.id]
    
    ); // if it doesn't, add it
  }
  
  return (
    <div className="[&>*]:my-2">
      {/* Searchbar */}
      {!isShowingBookmarks && (
        <div className="flex flex-col gap-1">
          <label htmlFor="filter" className="block text-sm">Search recipes</label>
          <input
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          type="search"
          name="filter"
          id="filter"
          className="border rounded-md border-lime-700 p-2 w-full max-w-sm mb-4"
          placeholder="Looking for something specific?"
          />
          <Categories setDiet={setDiet}/>
        </div>
      )}


      {/* Display warning in case of No */}
      {isUnavailable && <p>Persistence in the app is unavailable: Saved favourites won't persist across sessions.</p>}

      {/* Browse and saved buttons */}
      <button 
        onClick={() => setIsShowingBookmarks(false)}
        aria-pressed={!isShowingBookmarks}
        className="p-2 border border-amber-300 text-amber-500 cursor-pointer rounded-full mr-2 focus:outline-1 focus:outline-offset-2 focus:outline-amber-500 shadow-md"
      >
        Browse
      </button>
      <button 
        onClick={() => setIsShowingBookmarks(true)}
        aria-pressed={isShowingBookmarks}
        className="p-2 border border-amber-300 text-amber-500 cursor-pointer rounded-full focus:outline-1 focus:outline-offset-2 focus:outline-amber-500 shadow-md"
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

      <div aria-live="polite">
        <p>Total recipes: {visibleRecipes.length}</p>
        {/* If no matches during filtering */}
        {!isShowingBookmarks && results.length <= 0 && <p className="my-2">Unfortunately, there's no result with the current filters</p>
        }
      </div>
      {!isShowingBookmarks && results.length <= 0 && <button className="rounded-full bg-green-200 py-2 px-4 m-2 min-w-12 cursor-pointer text-teal-900" onClick={() => resetQueries()}>
        Reset filters
      </button>}

      {/* Actual results */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 gap-4 place-items-center">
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
      </main>
    </div>
  )
}

export default Recipes