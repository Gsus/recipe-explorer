import { createRoot } from 'react-dom/client';
import './styles.css';
import Recipes from './Recipes'
import recipesData from "../data/recipes.json"
import type { RecipeData } from "./types";

function App() {
  return (
    <div>
      <h1 className="text-3xl">Recipes!</h1>
      <Recipes recipes={recipesData as RecipeData[]}/>
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');
createRoot(root).render(<App />);