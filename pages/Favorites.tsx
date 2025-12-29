
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RECIPES } from '../data/recipes';
import { Language, ViewMode } from '../types';

interface FavoritesProps {
  lang: Language;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const Favorites: React.FC<FavoritesProps> = ({ lang, favorites, toggleFavorite }) => {
  const navigate = useNavigate();
  const [view, setView] = useState<ViewMode>('grid');
  const [filter, setFilter] = useState<string>('All');

  const favoriteRecipes = RECIPES.filter(r => favorites.includes(r.id));
  const filtered = filter === 'All' ? favoriteRecipes : favoriteRecipes.filter(r => r.category === filter);

  return (
    <div className="app-container min-h-screen pb-24">
      <header className="px-5 pt-8 pb-4 sticky top-0 bg-bg-dark/95 backdrop-blur-md z-30">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-2xl font-bold text-white">
              {lang === 'en' ? 'Favorites' : 'பிடித்தவை'}
            </h1>
            <p className="text-sm font-medium text-stone-500">
              {lang === 'en' ? 'Your saved culinary gems' : 'நீங்கள் சேமித்த சமையல் குறிப்புகள்'}
            </p>
          </div>
          <button 
            onClick={() => navigate('/search')}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-dark shadow-sm hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-stone-300">search</span>
          </button>
        </div>
      </header>

      <div className="px-5 pb-4 space-y-4">
        {/* View Switcher */}
        <div className="flex p-1.5 bg-accent-dark rounded-xl border border-white/5">
          <button 
            onClick={() => setView('grid')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-lg transition-all duration-200 ${view === 'grid' ? 'bg-surface-dark shadow-sm text-primary' : 'text-stone-500'}`}
          >
            <span className="material-symbols-outlined mr-2 text-[20px]">grid_view</span>
            <span className="text-xs font-bold uppercase tracking-wide">Grid</span>
          </button>
          <button 
            onClick={() => setView('list')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-lg transition-all duration-200 ${view === 'list' ? 'bg-surface-dark shadow-sm text-primary' : 'text-stone-500'}`}
          >
            <span className="material-symbols-outlined mr-2 text-[20px]">view_list</span>
            <span className="text-xs font-bold uppercase tracking-wide">List</span>
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Sweets', 'Healthy'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all touch-feedback ${filter === f ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-dark border border-white/5 text-stone-400 hover:border-primary/50'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <main className="px-5">
        {favoriteRecipes.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <span className="material-symbols-outlined text-6xl text-stone-600">bookmark_border</span>
            <p className="text-stone-400">No favorites yet. Start saving some!</p>
            <button 
              onClick={() => navigate('/home')}
              className="text-primary font-bold hover:underline"
            >
              Discover Recipes
            </button>
          </div>
        ) : (
          <div className={view === 'grid' ? "grid grid-cols-2 gap-4" : "flex flex-col gap-4"}>
            {filtered.map(recipe => (
              <div 
                key={recipe.id}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
                className={`group relative overflow-hidden rounded-2xl bg-surface-dark shadow-lg cursor-pointer ${view === 'list' ? 'flex items-center p-3 gap-4' : 'aspect-[4/5]'}`}
              >
                <img 
                  src={recipe.image} 
                  className={view === 'list' ? "size-20 rounded-xl object-cover" : "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"} 
                  alt={recipe.name[lang]} 
                />
                
                {view === 'grid' ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-3 flex flex-col justify-end">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center bg-black/40 backdrop-blur-sm rounded-md px-1.5 py-0.5 border border-white/10">
                          <span className="material-symbols-outlined text-primary text-[12px] mr-1 fill-1">star</span>
                          <span className="text-[10px] font-bold text-white">{recipe.rating}</span>
                        </div>
                        <span className="text-[10px] text-gray-200 font-medium bg-black/40 px-1.5 py-0.5 rounded-md backdrop-blur-sm">{recipe.prepTime} min</span>
                      </div>
                      <h3 className="text-sm font-bold text-white leading-tight mb-1 group-hover:text-primary transition-colors">{recipe.name[lang]}</h3>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe.id); }}
                      className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-primary"
                    >
                      <span className="material-symbols-outlined fill-1 text-[18px]">favorite</span>
                    </button>
                  </>
                ) : (
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold text-white truncate">{recipe.name[lang]}</h3>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe.id); }}
                        className="text-primary"
                      >
                        <span className="material-symbols-outlined fill-1 text-[20px]">favorite</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-stone-500 mb-2 truncate">{recipe.description[lang]}</p>
                    <div className="flex items-center gap-2 text-[10px] text-stone-400">
                      <span className="flex items-center gap-0.5"><span className="material-symbols-outlined text-[12px] text-primary">schedule</span> {recipe.prepTime}m</span>
                      <span className="flex items-center gap-0.5"><span className="material-symbols-outlined text-[12px] text-yellow-400 fill-1">star</span> {recipe.rating}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        
        {favoriteRecipes.length > 0 && (
          <div className="mt-12 mb-4 text-center">
            <span className="inline-block h-1 w-12 bg-surface-dark rounded-full mb-3"></span>
            <p className="text-xs text-stone-600">You've reached the end of your favorites.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
