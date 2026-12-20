import { useState } from "react";
import type { RecipeCardProps } from "./types"
import BookmarkBtn from "./BookmarkBtn"
import PlusMinusBtn from "./PlusMinusBtn"

const RecipeCard = (
  {
    id,
    category,
    title,
    description,
    image,
    imageAlt,
    minutes,
    servings,
    ingredients,
    steps,
    diet,
    recipe,
    saveRecipe,
    isSaved
  }: RecipeCardProps
) => {
  const [active, setActive] = useState(false);

  const getDietList = (): string => {
    let dietListText: string = `${diet[0]}`; 
    diet.forEach((dietEntry, index, array) => {
      if (dietEntry !== array[0]) {
        dietListText = dietListText + ', ' + dietEntry
      };
    });
    dietListText = dietListText.trim();
    return dietListText;
  }

  return (
    <div data-active={active} className="p-5 border rounded-lg bg-teal-50 border-lime-700 max-w-sm relative shadow-md transition duration-300 ease-in-out hover:scale-102 hover:-translate-y-1">
      <h2 className="text-lg my-2 uppercase tracking-wide">{title}</h2>
      <BookmarkBtn 
        saveRecipe={() => saveRecipe(recipe)}
        isSaved={isSaved}
        title={title}
      />

      <img src={image} alt={imageAlt} className="w-full aspect-[4/3] object-contain"/>

      <div className="relative">
        <p className="italic">Diet: {getDietList()}</p>
        <p className="italic">Cooking time: {minutes} minutes</p>
        <PlusMinusBtn 
          setActiveFn={() => setActive((prev) => !prev)}
          active={active}
        />
      </div>

      {active && (
        <div className="[&>*]:mt-2">
          <p>{description}</p>
          {/* Display servings, ingredients, and steps*/}
          <p className="underline underline-offset-4">Servings: {servings}</p>
          <div>
            <p className="underline underline-offset-4">Ingredients:</p>
            <ul>
              {ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
            </ul>
          </div>
          <div>
            <p className="underline underline-offset-4">Steps:</p>
            <ul>
              {steps.map((step, index) => <li key={index}>{step}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecipeCard;