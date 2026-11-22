import { useState } from "react";
import type { RecipeCardProps } from "./types"
import BookmarkBtn from "./BookmarkBtn"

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
    <div data-active={active} onClick={() => setActive(!active)} className="m-4 p-2 border ">
      <div className="flex justify-between">
        <h2>{title}</h2>
        <BookmarkBtn 
          saveRecipe={() => saveRecipe(recipe)} 
          isSaved={isSaved}
          title={title}
        />
      </div>
      <img src={image} alt={imageAlt} />
      <p>Diet: {getDietList()}</p>
      <p>Cooking time: {minutes} minutes</p>

      {active && (
        <div>
          <p id="description">{description}</p>
          {/* Display servings, ingredients, and steps*/}
          <p id="servings">Servings: {servings}</p>
          <div id="ingredients">
            <p>Ingredients:</p>
            <ul>
              {ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
            </ul>
          </div>
          <div id="steps">
            <p>Steps:</p>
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