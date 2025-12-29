
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RECIPES } from '../data/recipes';
import { Language } from '../types';

interface SearchProps {
  lang: Language;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const Search: React.FC<SearchProps> = ({ lang, favorites, toggleFavorite }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Handle category from URL query params
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Sweets', 'Healthy'].includes(categoryParam)) {
      setActiveFilter(categoryParam);
    }
  }, [searchParams]);

  // All available filter options including all categories
  const filterOptions = [
    { key: 'All', label: { en: 'All', ta: 'அனைத்தும்' } },
    { key: 'Breakfast', label: { en: 'Breakfast', ta: 'காலை உணவு' } },
    { key: 'Lunch', label: { en: 'Lunch', ta: 'மதிய உணவு' } },
    { key: 'Dinner', label: { en: 'Dinner', ta: 'இரவு உணவு' } },
    { key: 'Snacks', label: { en: 'Snacks', ta: 'சிற்றுண்டி' } },
    { key: 'Sweets', label: { en: 'Sweets', ta: 'இனிப்பு' } },
    { key: 'Healthy', label: { en: 'Healthy', ta: 'ஆரோக்கியம்' } },
    { key: 'Veg', label: { en: 'Veg', ta: 'சைவம்' } },
    { key: 'Non-Veg', label: { en: 'Non-Veg', ta: 'அசைவம்' } },
    { key: 'Quick', label: { en: '< 30 mins', ta: '< 30 நிமிடம்' } },
    { key: 'Trending', label: { en: 'Trending', ta: 'பிரபலமான' } },
  ];

  const filteredResults = useMemo(() => {
    let results = RECIPES;
    
    // Search by name or description
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(r => 
        r.name.en.toLowerCase().includes(q) || 
        r.name.ta.toLowerCase().includes(q) ||
        r.description.en.toLowerCase().includes(q) ||
        r.description.ta.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }

    // Apply category/type filters
    if (activeFilter !== 'All') {
      switch (activeFilter) {
        case 'Veg':
          results = results.filter(r => r.isVeg);
          break;
        case 'Non-Veg':
          results = results.filter(r => !r.isVeg);
          break;
        case 'Quick':
          results = results.filter(r => r.prepTime < 30);
          break;
        case 'Trending':
          results = results.filter(r => r.isTrending);
          break;
        case 'Breakfast':
        case 'Lunch':
        case 'Dinner':
        case 'Snacks':
        case 'Sweets':
        case 'Healthy':
          results = results.filter(r => r.category === activeFilter);
          break;
      }
    }

    return results;
  }, [query, activeFilter]);

  return (
    <div className="app-container min-h-screen pb-24">
      {/* Search Header */}
      <div className="sticky top-0 z-40 bg-bg-dark/95 backdrop-blur-sm border-b border-white/5 pb-2">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="relative flex flex-1 items-center h-12">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-500">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input 
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="block w-full h-full pl-10 pr-10 py-2 rounded-xl border-none bg-surface-dark text-white placeholder-stone-500 focus:ring-2 focus:ring-primary transition-all text-base shadow-sm"
                placeholder={lang === 'en' ? 'Search recipes, ingredients...' : 'சமையல், பொருட்கள் தேடு...'}
              />
              {query && (
                <button 
                  onClick={() => setQuery('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-stone-500 hover:text-white touch-feedback"
                >
                  <span className="material-symbols-outlined text-[20px]">cancel</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Chips - Scrollable */}
        <div className="flex gap-2 px-4 sm:px-6 overflow-x-auto scrollbar-hide pb-2">
          {filterOptions.map(f => (
            <button 
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`flex h-9 shrink-0 items-center justify-center rounded-full px-4 transition-all text-sm font-medium border touch-feedback ${
                activeFilter === f.key 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                  : 'bg-surface-dark border-white/5 text-stone-400 hover:border-primary/50'
              }`}
            >
              {f.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <main className="px-4 sm:px-6 py-4 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-stone-500 text-sm font-medium">
            {filteredResults.length} {lang === 'en' ? 'Recipes Found' : 'சமையல் குறிப்புகள்'}
          </p>
          {activeFilter !== 'All' && (
            <button 
              onClick={() => setActiveFilter('All')}
              className="text-primary text-sm font-medium touch-feedback"
            >
              {lang === 'en' ? 'Clear Filter' : 'வடிகட்டியை அழி'}
            </button>
          )}
        </div>

        {/* Recipe Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredResults.map(recipe => (
            <div 
              key={recipe.id}
              onClick={() => navigate(`/recipe/${recipe.id}`)}
              className="group flex flex-col rounded-2xl bg-surface-dark overflow-hidden transition-all hover:shadow-lg border border-white/5 cursor-pointer touch-feedback"
            >
              <div className="relative w-full aspect-video overflow-hidden">
                <img 
                  src={recipe.image} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt={recipe.name[lang]}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe.id); }}
                    className={`flex items-center justify-center w-8 h-8 rounded-full bg-black/30 backdrop-blur-md transition-colors ${favorites.includes(recipe.id) ? 'text-primary' : 'text-white'}`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${favorites.includes(recipe.id) ? 'fill-1' : ''}`}>favorite</span>
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border border-white/20 backdrop-blur-sm ${recipe.isVeg ? 'bg-green-500/40 text-white' : 'bg-red-500/40 text-white'}`}>
                    {recipe.isVeg ? (lang === 'en' ? 'Veg' : 'சைவம்') : (lang === 'en' ? 'Non-Veg' : 'அசைவம்')}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold border border-white/20 backdrop-blur-sm bg-primary/40 text-white">
                    {recipe.category}
                  </span>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-white text-base sm:text-lg font-bold leading-tight truncate">{recipe.name[lang]}</h3>
                    <p className="text-xs sm:text-sm text-stone-500 line-clamp-2">{recipe.description[lang]}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-green-900/30 px-1.5 py-0.5 rounded text-green-400 text-xs font-bold shrink-0">
                    <span>{recipe.rating}</span>
                    <span className="material-symbols-outlined text-[12px] fill-1">star</span>
                  </div>
                </div>
                <div className="h-px bg-white/5 my-2 sm:my-3"></div>
                <div className="flex items-center gap-3 sm:gap-4 text-stone-400 text-xs sm:text-sm">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-primary">schedule</span>
                    <span>{recipe.prepTime} {lang === 'en' ? 'min' : 'நிமி'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-orange-400">local_fire_department</span>
                    <span>{recipe.spiceLevel}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] sm:text-[18px] text-blue-400">restaurant</span>
                    <span>{recipe.servings}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-surface-dark flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-stone-500">search_off</span>
            </div>
            <p className="text-stone-400 font-medium">{lang === 'en' ? 'No recipes found' : 'சமையல் கிடைக்கவில்லை'}</p>
            <p className="text-stone-500 text-sm mt-1">{lang === 'en' ? 'Try a different search term' : 'வேறு சொல்லைத் தேடுங்கள்'}</p>
            <button 
              onClick={() => { setQuery(''); setActiveFilter('All'); }} 
              className="text-primary font-bold mt-4 touch-feedback"
            >
              {lang === 'en' ? 'Clear All Filters' : 'அனைத்தையும் அழி'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Search;
