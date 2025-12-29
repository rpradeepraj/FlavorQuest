
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Language } from '../types';

interface WelcomeProps {
  setLang: (l: Language) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ setLang }) => {
  const navigate = useNavigate();

  const handleSelect = (l: Language) => {
    setLang(l);
    localStorage.setItem('fq_lang', l);
    navigate('/login');
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-bg-dark">
      {/* Background Hero */}
      <div className="absolute inset-0 z-0 h-[65vh] w-full">
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1596797038530-2c39fa81b487?auto=format&fit=crop&q=80&w=1000")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-bg-dark/60 to-bg-dark"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/80 to-transparent bottom-0 h-3/4"></div>
      </div>

      <div className="relative z-10 flex flex-col flex-grow justify-end px-6 pb-12 pt-20 max-w-md mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm mb-6 border border-primary/30 shadow-[0_0_15px_rgba(236,91,19,0.3)]">
            <span className="material-symbols-outlined text-primary text-3xl">restaurant_menu</span>
          </div>
          <h1 className="text-white tracking-tight text-4xl font-extrabold leading-tight mb-3">
            Discover Authentic <br/> <span className="text-primary">Flavors</span>
          </h1>
          <p className="text-stone-400 text-base font-normal max-w-xs mx-auto">
            Choose your preferred language to start your culinary journey.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <button 
            onClick={() => handleSelect('en')}
            className="group relative overflow-hidden rounded-2xl bg-surface-dark/40 border border-white/5 p-1 transition-all duration-300 hover:border-primary hover:bg-surface-dark/60 active:scale-[0.98]"
          >
            <div className="flex items-center gap-4 p-3 pr-4 text-left">
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-accent-dark">
                <img src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=200" className="h-full w-full object-cover transition-transform group-hover:scale-110" alt="English" />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">English</span>
                <span className="text-sm text-stone-400">Browse recipes in English</span>
              </div>
              <span className="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors">arrow_forward_ios</span>
            </div>
          </button>

          <button 
            onClick={() => handleSelect('ta')}
            className="group relative overflow-hidden rounded-2xl bg-surface-dark/40 border border-white/5 p-1 transition-all duration-300 hover:border-primary hover:bg-surface-dark/60 active:scale-[0.98]"
          >
            <div className="flex items-center gap-4 p-3 pr-4 text-left">
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-accent-dark">
                <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200" className="h-full w-full object-cover transition-transform group-hover:scale-110" alt="Tamil" />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">தமிழ்</span>
                <span className="text-sm text-stone-400">தமிழில் சமையல் குறிப்புகள்</span>
              </div>
              <span className="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors">arrow_forward_ios</span>
            </div>
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[10px] uppercase tracking-widest text-white/30 font-semibold">
            By continuing, you agree to our Terms
          </p>
          <div className="h-1 w-12 bg-white/10 mx-auto rounded-full mt-6"></div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
