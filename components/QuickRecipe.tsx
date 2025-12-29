import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Recipe, Language } from '../types';
import { RECIPES } from '../data/recipes';

interface QuickRecipeProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

const QuickRecipe: React.FC<QuickRecipeProps> = ({ lang, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const getRandomRecipe = () => {
    const randomIndex = Math.floor(Math.random() * RECIPES.length);
    return RECIPES[randomIndex];
  };

  useEffect(() => {
    if (isOpen) {
      setRecipe(getRandomRecipe());
    }
  }, [isOpen]);

  const handleShuffle = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setRecipe(getRandomRecipe());
      setIsAnimating(false);
    }, 300);
  };

  const handleViewRecipe = () => {
    if (recipe) {
      onClose();
      navigate(`/recipe/${recipe.id}`);
    }
  };

  if (!isOpen || !recipe) return null;

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-sm transform transition-all duration-300 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl bg-surface-dark shadow-2xl">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img 
              src={recipe.image} 
              alt={recipe.name[lang]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-transparent" />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${recipe.isVeg ? 'bg-green-500/30 text-green-300 border border-green-400/30' : 'bg-primary/30 text-orange-200 border border-primary/30'}`}>
                {recipe.isVeg ? '🥬 Veg' : '🍗 Non-Veg'}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-md border border-white/10">
                ⭐ {recipe.rating}
              </span>
            </div>

            {/* Quick Badge */}
            <div className="absolute top-4 right-4">
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/90 text-white text-xs font-bold shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                Quick Pick
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="text-2xl font-bold text-white leading-tight">{recipe.name[lang]}</h2>
              <span className="shrink-0 px-2 py-1 rounded-lg bg-accent-dark text-xs text-stone-300 font-medium">
                {recipe.category}
              </span>
            </div>

            <p className="text-stone-400 text-sm mb-4 line-clamp-2">{recipe.description[lang]}</p>

            {/* Meta */}
            <div className="flex items-center gap-4 mb-6 text-sm text-stone-400">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-[18px]">schedule</span>
                <span>{recipe.prepTime} mins</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-orange-400 text-[18px]">local_fire_department</span>
                <span>{recipe.spiceLevel}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-blue-400 text-[18px]">group</span>
                <span>{recipe.servings} servings</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleShuffle}
                className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-xl bg-surface-dark border border-white/10 text-white font-semibold hover:bg-accent-dark transition-colors"
              >
                <span className="material-symbols-outlined">shuffle</span>
                {lang === 'en' ? 'Another' : 'வேறு'}
              </button>
              <button
                onClick={handleViewRecipe}
                className="flex items-center justify-center gap-2 flex-[2] py-3.5 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors"
              >
                <span className="material-symbols-outlined">menu_book</span>
                {lang === 'en' ? 'View Recipe' : 'சமையல் பார்'}
              </button>
            </div>
          </div>
        </div>

        {/* Hint */}
        <p className="text-center text-xs text-white/40 mt-4">
          {lang === 'en' ? 'Tap outside to close' : 'மூட வெளியே தட்டவும்'}
        </p>
      </div>
    </div>
  );
};

export default QuickRecipe;
