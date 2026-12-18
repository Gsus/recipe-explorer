import { createRoot } from 'react-dom/client';
import './styles.css';
import Recipes from './Recipes'
import recipesData from "../data/recipes.json"
import type { RecipeData } from "./types";

function App() {
  return (
    <div className="bg-emerald-50 p-6 min-h-screen xl:mx-auto xl:w-[90%]">
      <h1 className="text-2xl uppercase tracking-widest">Recipe Library</h1>
      <h2 className="text-md mb-4 uppercase tracking-widest italic opacity-70">A dedicated React and Tailwind CSS Project</h2>
      <Recipes recipes={recipesData as RecipeData[]}/>
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');
createRoot(root).render(<App />);