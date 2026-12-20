import type { DietOptions } from "./types"
type SetDietProp = {
  setDiet: (diet: DietOptions) => void
}

const Categories = ({ setDiet }: SetDietProp) => {
  return (
    <fieldset className="flex flex-wrap gap-3 [&>button]:cursor-pointer [&>button]:text-teal-900 [&>button]:shadow-md [&>button]:focus:outline-1 [&>button]:focus:outline-offset-2 [&>button]:focus:outline-green-500 mb-2">
      <legend className="mb-1 text-sm">Filter recipes by diet</legend>
      <button
        className="rounded-full bg-green-200 py-2 px-4 min-w-12"
        onClick={() => setDiet("all")}
      >
        All
      </button>
      <button
        className="rounded-full bg-green-200 py-2 px-4 min-w-12"
        onClick={() => setDiet("vegetarian")}
      >
        Vegetarian
      </button>
      <button
        className="rounded-full bg-green-200 py-2 px-4 min-w-12"
        onClick={() => setDiet("vegan")}
      >
        Vegan
      </button>
      <button
        className="rounded-full bg-green-200 py-2 px-4 min-w-12"
        onClick={() => setDiet("gluten-free")}
      >
        Gluten-free
      </button>
    </fieldset>
  )
}

export default Categories
