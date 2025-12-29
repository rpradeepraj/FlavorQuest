
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, Recipe } from '../types';
import { RECIPES } from '../data/recipes';
import { useAuth } from '../contexts/AuthContext';

// Get time-based greeting
const getGreeting = (lang: Language): string => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return lang === 'en' ? 'Good Morning,' : 'காலை வணக்கம்,';
  } else if (hour < 17) {
    return lang === 'en' ? 'Good Afternoon,' : 'மதிய வணக்கம்,';
  } else {
    return lang === 'en' ? 'Good Evening,' : 'மாலை வணக்கம்,';
  }
};

interface HomeProps {
  lang: Language;
  toggleLang: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ lang, toggleLang, favorites, toggleFavorite }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const trending = RECIPES.filter(r => r.isTrending).slice(0, 5);
  const categories: {icon: string, label: {[key: string]: string}, key: string}[] = [
    { icon: '🥞', label: { en: 'Breakfast', ta: 'காலை உணவு' }, key: 'Breakfast' },
    { icon: '🍚', label: { en: 'Lunch', ta: 'மதிய உணவு' }, key: 'Lunch' },
    { icon: '🍛', label: { en: 'Dinner', ta: 'இரவு உணவு' }, key: 'Dinner' },
    { icon: '🍿', label: { en: 'Snacks', ta: 'சிற்றுண்டி' }, key: 'Snacks' },
    { icon: '🍩', label: { en: 'Sweets', ta: 'இனிப்புகள்' }, key: 'Sweets' },
    { icon: '🥗', label: { en: 'Healthy', ta: 'ஆரோக்கியம்' }, key: 'Healthy' },
  ];

  const freshRecipes = RECIPES.slice(0, 12);

  return (
    <div className="app-container pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-bg-dark/95 backdrop-blur-md border-b border-white/5 transition-colors duration-300">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=guest'} 
                className="size-10 rounded-full ring-2 ring-primary/50 object-cover" 
                alt={user?.name || 'Profile'}
              />
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-bg-dark rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-stone-500 font-medium">{getGreeting(lang)}</span>
              <h2 className="text-lg font-bold leading-tight">
                {lang === 'en' ? `Hello, ${user?.name?.split(' ')[0] || 'Guest'}!` : `வணக்கம், ${user?.name?.split(' ')[0] || 'விருந்தினர்'}!`}
              </h2>
            </div>
          </div>
          <button 
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-dark border border-transparent hover:border-primary/50 transition-all"
          >
            <span className="text-xs font-bold text-primary">{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            <span className="material-symbols-outlined text-[16px] text-stone-400">language</span>
          </button>
        </div>
      </header>

      {/* Search Bar Placeholder */}
      <div className="px-4 py-2 mt-2">
        <div 
          onClick={() => navigate('/search')}
          className="relative group cursor-pointer"
        >
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-stone-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <div className="block w-full pl-10 pr-3 py-3.5 rounded-2xl bg-surface-dark text-stone-400 text-sm shadow-sm border border-transparent hover:border-white/10">
            {lang === 'en' ? 'Search recipes...' : 'சமையல் குறிப்புகளைத் தேடு...'}
          </div>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button className="p-1 rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <section className="mt-6">
        <div className="px-4 mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">{lang === 'en' ? 'Featured / சிறப்பு' : 'சிறப்பு உணவுகள்'}</h3>
          <button onClick={() => navigate('/search')} className="text-xs font-bold text-primary">See All</button>
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-4 snap-x snap-mandatory scrollbar-hide">
          {trending.map(recipe => (
            <div 
              key={recipe.id}
              onClick={() => navigate(`/recipe/${recipe.id}`)}
              className="snap-center shrink-0 w-[85%] relative rounded-2xl overflow-hidden aspect-[16/9] group shadow-lg cursor-pointer"
            >
              <img src={recipe.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={recipe.name[lang]} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                Trending
              </div>
              <div className="absolute bottom-0 left-0 p-4 w-full">
                <h4 className="text-xl font-bold text-white mb-1">{recipe.name[lang]}</h4>
                <div className="flex items-center gap-3 text-xs text-stone-200">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-primary">schedule</span>
                    <span>{recipe.prepTime} Mins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-yellow-400 fill-1">star</span>
                    <span>{recipe.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="mt-4">
        <h3 className="px-4 sm:px-6 mb-3 text-lg font-bold">{lang === 'en' ? 'Categories / வகைகள்' : 'வகைகள்'}</h3>
        <div className="flex overflow-x-auto gap-3 px-4 sm:px-6 pb-2 scrollbar-hide">
          {categories.map((cat, i) => (
            <button 
              key={i} 
              onClick={() => navigate(`/search?category=${cat.key}`)}
              className="flex flex-col items-center gap-2 shrink-0 group touch-feedback"
            >
              <div className="size-14 sm:size-16 rounded-2xl bg-surface-dark flex items-center justify-center border border-transparent group-hover:border-primary group-hover:bg-primary/10 transition-all">
                <span className="text-2xl sm:text-3xl">{cat.icon}</span>
              </div>
              <span className="text-xs font-medium text-stone-400">{cat.label[lang]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Latest Recipes Section */}
      <section className="mt-6 px-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{lang === 'en' ? 'Fresh Recipes / புதியவை' : 'புதிய சமையல் குறிப்புகள்'}</h3>
          <button className="p-1 rounded-full hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-stone-400">filter_list</span>
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {freshRecipes.map(recipe => (
            <div 
              key={recipe.id}
              onClick={() => navigate(`/recipe/${recipe.id}`)}
              className="flex gap-4 p-3 bg-surface-dark rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <img src={recipe.image} className="w-24 h-24 shrink-0 rounded-xl object-cover" alt={recipe.name[lang]} />
              <div className="flex flex-col flex-1 justify-center">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-white line-clamp-1">{recipe.name[lang]}</h4>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe.id); }}
                    className={`transition-colors ${favorites.includes(recipe.id) ? 'text-primary' : 'text-stone-500 hover:text-primary'}`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${favorites.includes(recipe.id) ? 'fill-1' : ''}`}>favorite</span>
                  </button>
                </div>
                <p className="text-xs text-stone-400 mb-2 font-medium line-clamp-1">{recipe.description[lang]}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1 text-xs text-yellow-500 font-bold">
                    <span className="material-symbols-outlined text-[14px] fill-1">star</span>
                    {recipe.rating} <span className="text-stone-500 font-normal">({recipe.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-stone-400">
                    <span className="material-symbols-outlined text-[14px]">timer</span>
                    {recipe.prepTime}m
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
