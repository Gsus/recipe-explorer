export interface RecipeData {
  id: string
  title: string
  description: string
  minutes: number
  servings: number
  diet: DietOptions[]
  category: string
  ingredients: string[]
  steps: string[]
  image: string
  imageAlt: string
}

export type DietOptions = "all" | "vegetarian" | "vegan" | "gluten-free"

export interface RecipeCardProps extends RecipeData {
  recipe: RecipeData
  saveRecipe: (recipe: RecipeData) => void
  isSaved: boolean
}

export interface BookmarkBtnProps  {
  saveRecipe: () => void
  isSaved: boolean
  title: string
}

export type BookmarkIconProps = Partial<Pick<BookmarkBtnProps, "isSaved">>

export interface PlusMinusBtnProps {
  active: boolean
  setActiveFn: () => void
}

export type PlusMinusIconProps = Partial<Pick<PlusMinusBtnProps, "active">>