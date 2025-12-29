import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Language } from '../types';
import { RECIPES } from '../data/recipes';

interface ProfileProps {
  lang: Language;
  toggleLang: () => void;
  favorites: string[];
}

const Profile: React.FC<ProfileProps> = ({ lang, toggleLang, favorites }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const stats = [
    { 
      icon: 'favorite', 
      value: favorites.length, 
      label: lang === 'en' ? 'Saved Recipes' : 'சேமித்த சமையல்' 
    },
    { 
      icon: 'menu_book', 
      value: RECIPES.length, 
      label: lang === 'en' ? 'Total Recipes' : 'மொத்த சமையல்' 
    },
    { 
      icon: 'restaurant', 
      value: RECIPES.filter(r => r.isVeg).length, 
      label: lang === 'en' ? 'Veg Recipes' : 'சைவ உணவுகள்' 
    },
  ];

  const menuItems = [
    { icon: 'notifications', label: lang === 'en' ? 'Notifications' : 'அறிவிப்புகள்', action: () => {} },
    { icon: 'download', label: lang === 'en' ? 'Downloaded Recipes' : 'பதிவிறக்கிய சமையல்', action: () => {} },
    { icon: 'share', label: lang === 'en' ? 'Share App' : 'ஆப்பை பகிர்', action: () => {} },
    { icon: 'star', label: lang === 'en' ? 'Rate Us' : 'மதிப்பீடு செய்', action: () => {} },
    { icon: 'help', label: lang === 'en' ? 'Help & Support' : 'உதவி & ஆதரவு', action: () => {} },
  ];

  return (
    <div className="app-container min-h-screen pb-24">
      {/* Header */}
      <header className="px-5 pt-8 pb-4 sticky top-0 bg-bg-dark/95 backdrop-blur-md z-30">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">
            {lang === 'en' ? 'Profile' : 'சுயவிவரம்'}
          </h1>
          <button 
            onClick={() => navigate('/home')}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-dark hover:bg-accent-dark transition-colors"
          >
            <span className="material-symbols-outlined text-stone-300">close</span>
          </button>
        </div>
      </header>

      <main className="px-5 space-y-6">
        {/* User Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 p-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <img 
                src={user?.avatar} 
                alt={user?.name}
                className="size-20 rounded-2xl object-cover ring-4 ring-primary/30"
              />
              <div className="absolute -bottom-1 -right-1 size-6 bg-green-500 rounded-full border-4 border-bg-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xs">check</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-white">{user?.name}</h2>
              <p className="text-stone-400 text-sm">{user?.email}</p>
              <span className="mt-2 text-xs text-primary font-semibold">
                {lang === 'en' ? '✨ Premium Member' : '✨ பிரீமியம் உறுப்பினர்'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface-dark border border-white/5"
            >
              <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
              <span className="text-2xl font-bold text-white">{stat.value}</span>
              <span className="text-[10px] text-stone-400 font-medium text-center leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Language Toggle */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-dark border border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <span className="material-symbols-outlined text-primary">translate</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-medium">{lang === 'en' ? 'Language' : 'மொழி'}</span>
              <span className="text-xs text-stone-400">{lang === 'en' ? 'English' : 'தமிழ்'}</span>
            </div>
          </div>
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors"
          >
            <span className="text-sm font-bold text-primary">{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            <span className="material-symbols-outlined text-primary text-[18px]">swap_horiz</span>
          </button>
        </div>

        {/* Menu Items */}
       

        {/* About Section */}
        <div className="flex flex-col items-center gap-2 py-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">restaurant_menu</span>
            <span className="text-lg font-bold text-white">FlavorQuest</span>
          </div>
          <p className="text-xs text-stone-500">Version 1.0.0</p>
          <p className="text-[10px] text-stone-600 text-center max-w-xs">
            {lang === 'en' 
              ? 'Discover authentic South Indian recipes with detailed procedures in Tamil & English.'
              : 'தமிழ் மற்றும் ஆங்கிலத்தில் விரிவான நடைமுறைகளுடன் உண்மையான தென்னிந்திய சமையல் குறிப்புகளைக் கண்டறியுங்கள்.'
            }
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 font-semibold hover:bg-red-500/20 transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>{lang === 'en' ? 'Logout' : 'வெளியேறு'}</span>
        </button>
      </main>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-surface-dark border border-white/10 p-6 shadow-2xl">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-4">
                <span className="material-symbols-outlined text-red-400 text-3xl">logout</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {lang === 'en' ? 'Logout?' : 'வெளியேறவா?'}
              </h3>
              <p className="text-stone-400 text-sm mb-6">
                {lang === 'en' 
                  ? 'Are you sure you want to logout from FlavorQuest?'
                  : 'FlavorQuest-இலிருந்து வெளியேற விரும்புகிறீர்களா?'
                }
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 py-3 rounded-xl bg-surface-dark border border-white/10 text-white font-semibold hover:bg-accent-dark transition-colors"
                >
                  {lang === 'en' ? 'Cancel' : 'ரத்து'}
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors"
                >
                  {lang === 'en' ? 'Logout' : 'வெளியேறு'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
