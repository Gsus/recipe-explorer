import type { DietOptions } from "./types"
type SetDietProp = {
  setDiet: (diet: DietOptions) => void;
}

const Categories = ({ setDiet  }: SetDietProp) => {  return (
    <div className="flex flex-wrap gap-3 [&>*]:cursor-pointer [&>*]:text-teal-900 [&>*]:shadow-md [&>*]:focus:outline-1 [&>*]:focus:outline-offset-2 [&>*]:focus:outline-green-500">
        <button className="rounded-full bg-green-200 py-2 px-4 min-w-12" onClick={() => setDiet("all")}>
          All
        </button>
        <button className="rounded-full bg-green-200 py-2 px-4 min-w-12" onClick={() => setDiet("vegetarian")}>
          Vegetarian
        </button>
        <button className="rounded-full bg-green-200 py-2 px-4 min-w-12" onClick={() => setDiet("vegan")}>Vegan</button>
        <button className="rounded-full bg-green-200 py-2 px-4 min-w-12" onClick={() => setDiet("gluten-free")}>
          Gluten-free
        </button>
      </div>
  );
}

export default Categories;