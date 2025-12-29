
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RECIPES } from '../data/recipes';
import { Language } from '../types';

interface RecipeDetailProps {
  lang: Language;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ lang: initialLang, favorites, toggleFavorite }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentLang, setCurrentLang] = useState<Language>(initialLang);
  const [completedIngredients, setCompletedIngredients] = useState<number[]>([]);

  const recipe = RECIPES.find(r => r.id === id);

  if (!recipe) {
    return <div className="p-10 text-center">Recipe not found.</div>;
  }

  const toggleIngredient = (index: number) => {
    setCompletedIngredients(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="app-container pb-32">
      {/* Sticky Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-bg-dark/90 backdrop-blur-md border-b border-white/10 app-container mx-auto">
        <div className="flex items-center p-4 justify-between h-16">
          <button 
            onClick={() => navigate(-1)}
            className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 text-white transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center gap-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 text-white transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button 
              onClick={() => toggleFavorite(recipe.id)}
              className={`flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors ${favorites.includes(recipe.id) ? 'text-primary' : 'text-stone-400'}`}
            >
              <span className={`material-symbols-outlined ${favorites.includes(recipe.id) ? 'fill-1' : ''}`}>favorite</span>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16">
        {/* Hero Image */}
        <div className="p-4">
          <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-lg group">
            <img src={recipe.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={recipe.name[currentLang]} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="inline-flex items-center px-2 py-1 rounded bg-primary/90 backdrop-blur-sm text-white text-xs font-bold mb-2">
                <span className="material-symbols-outlined text-[14px] mr-1">restaurant_menu</span>
                {recipe.isVeg ? (currentLang === 'en' ? 'Veg' : 'சைவம்') : (currentLang === 'en' ? 'Non-Veg' : 'அசைவம்')}
              </div>
              <h1 className="text-white text-3xl font-bold leading-tight drop-shadow-md">{recipe.name[currentLang]}</h1>
            </div>
          </div>
        </div>

        {/* Language Toggle */}
        <div className="px-4 py-2">
          <div className="flex h-12 w-full items-center justify-center rounded-xl bg-surface-dark p-1">
            <button 
              onClick={() => setCurrentLang('en')}
              className={`flex flex-1 items-center justify-center h-full rounded-lg text-sm font-bold transition-all ${currentLang === 'en' ? 'bg-primary text-white shadow-sm' : 'text-stone-400'}`}
            >
              English
            </button>
            <button 
              onClick={() => setCurrentLang('ta')}
              className={`flex flex-1 items-center justify-center h-full rounded-lg text-sm font-bold transition-all ${currentLang === 'ta' ? 'bg-primary text-white shadow-sm' : 'text-stone-400'}`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Meta Stats */}
        <div className="w-full overflow-x-auto scrollbar-hide px-4 py-4">
          <div className="flex gap-3 min-w-max">
            {[
              { icon: 'schedule', val: `${recipe.prepTime}m`, label: currentLang === 'en' ? 'Prep Time' : 'நேரம்' },
              { icon: 'group', val: recipe.servings, label: currentLang === 'en' ? 'Servings' : 'நபர்கள்' },
              { icon: 'local_fire_department', val: recipe.spiceLevel, label: currentLang === 'en' ? 'Spice' : 'காரம்' },
              { icon: 'nutrition', val: recipe.calories, label: currentLang === 'en' ? 'Calories' : 'கலோரி' },
            ].map((stat, i) => (
              <div key={i} className="flex min-w-[100px] flex-col gap-1 rounded-xl bg-surface-dark border border-white/5 p-3 items-center text-center shadow-sm">
                <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                <p className="text-white text-lg font-bold leading-none">{stat.val}</p>
                <p className="text-stone-400 text-xs font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ingredients */}
        <div className="px-4 py-2">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            {currentLang === 'en' ? 'Ingredients' : 'தேவையான பொருட்கள்'}
            <span className="text-sm font-normal text-stone-400 bg-surface-dark px-2 py-0.5 rounded-full">
              {recipe.ingredients.length} items
            </span>
          </h2>
          <div className="flex flex-col gap-3">
            {recipe.ingredients.map((ing, i) => (
              <label 
                key={i} 
                className="flex items-center gap-4 p-3 rounded-xl bg-surface-dark border border-white/5 shadow-sm hover:border-primary/50 transition-colors cursor-pointer group"
              >
                <input 
                  type="checkbox"
                  checked={completedIngredients.includes(i)}
                  onChange={() => toggleIngredient(i)}
                  className="w-6 h-6 rounded border-stone-600 text-primary focus:ring-primary/20 transition-all checked:bg-primary" 
                />
                <div className="flex flex-col">
                  <span className={`text-base font-medium transition-all ${completedIngredients.includes(i) ? 'text-stone-500 line-through' : 'text-white'}`}>
                    {ing.name[currentLang]}
                  </span>
                  <span className="text-xs text-stone-500">{ing.amount[currentLang]}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="px-4 py-8">
          <h2 className="text-2xl font-bold mb-6">{currentLang === 'en' ? 'Preparation' : 'செய்முறை'}</h2>
          <div className="relative border-l-2 border-dashed border-primary/20 ml-4 space-y-10">
            {recipe.instructions.map((step, i) => (
              <div key={i} className="relative pl-8">
                <div className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold shadow-lg shadow-primary/40 ring-4 ring-bg-dark">
                  {i + 1}
                </div>
                <div className="rounded-xl bg-surface-dark p-4 shadow-sm border border-white/5">
                  <p className="text-stone-200 leading-relaxed text-sm">
                    {step.text[currentLang]}
                  </p>
                  {i === 2 && (
                    <div className="mt-3 rounded-lg overflow-hidden w-full relative">
                      {/* <img src="https://images.unsplash.com/photo-1596797038530-2c39fa81b487?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Sautéing" /> */}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
