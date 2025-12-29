
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Language } from './types';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Pages
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import Search from './pages/Search';
import Profile from './pages/Profile';

// Components
import QuickRecipe from './components/QuickRecipe';

// Protected Route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-dark flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <span className="text-stone-400 text-sm">Loading...</span>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('fq_lang');
    return (saved as Language) || 'en';
  });
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showQuickRecipe, setShowQuickRecipe] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // Persist language to localStorage
  useEffect(() => {
    localStorage.setItem('fq_lang', lang);
  }, [lang]);

  // Persist favorites to local storage
  useEffect(() => {
    const saved = localStorage.getItem('fq_favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem('fq_favorites', JSON.stringify(next));
      return next;
    });
  };

  const toggleLang = () => setLang(l => l === 'en' ? 'ta' : 'en');

  const currentPath = location.pathname;
  const showNav = isAuthenticated && !['/login', '/', '/welcome'].includes(currentPath);

  return (
    <div className="min-h-screen bg-bg-dark text-stone-200">
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <Welcome setLang={setLang} />
          } 
        />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home lang={lang} toggleLang={toggleLang} favorites={favorites} toggleFavorite={toggleFavorite} />
          </ProtectedRoute>
        } />
        <Route path="/recipe/:id" element={
          <ProtectedRoute>
            <RecipeDetail lang={lang} favorites={favorites} toggleFavorite={toggleFavorite} />
          </ProtectedRoute>
        } />
        <Route path="/favorites" element={
          <ProtectedRoute>
            <Favorites lang={lang} favorites={favorites} toggleFavorite={toggleFavorite} />
          </ProtectedRoute>
        } />
        <Route path="/search" element={
          <ProtectedRoute>
            <Search lang={lang} favorites={favorites} toggleFavorite={toggleFavorite} />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile lang={lang} toggleLang={toggleLang} favorites={favorites} />
          </ProtectedRoute>
        } />
      </Routes>

      {/* Quick Recipe Modal */}
      <QuickRecipe 
        lang={lang} 
        isOpen={showQuickRecipe} 
        onClose={() => setShowQuickRecipe(false)} 
      />

      {/* Bottom Navigation */}
      {showNav && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-dark/95 backdrop-blur-xl border-t border-white/5 pb-safe-bottom">
          <div className="max-w-md mx-auto flex justify-around items-center h-16 px-4">
            <button 
              onClick={() => navigate('/home')}
              className={`flex flex-col items-center gap-1 transition-colors ${currentPath === '/home' ? 'text-primary' : 'text-stone-500 hover:text-stone-300'}`}
            >
              <span className={`material-symbols-outlined ${currentPath === '/home' ? 'fill-1' : ''}`}>home</span>
              <span className="text-[10px] font-medium">Home</span>
            </button>
            <button 
              onClick={() => navigate('/search')}
              className={`flex flex-col items-center gap-1 transition-colors ${currentPath === '/search' ? 'text-primary' : 'text-stone-500 hover:text-stone-300'}`}
            >
              <span className="material-symbols-outlined">search</span>
              <span className="text-[10px] font-medium">Search</span>
            </button>
            <div className="relative -top-6">
              <button 
                onClick={() => setShowQuickRecipe(true)}
                className="flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 border-4 border-bg-dark transform transition hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-3xl">bolt</span>
              </button>
            </div>
            <button 
              onClick={() => navigate('/favorites')}
              className={`flex flex-col items-center gap-1 transition-colors ${currentPath === '/favorites' ? 'text-primary' : 'text-stone-500 hover:text-stone-300'}`}
            >
              <span className={`material-symbols-outlined ${currentPath === '/favorites' ? 'fill-1' : ''}`}>favorite</span>
              <span className="text-[10px] font-medium">Saved</span>
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className={`flex flex-col items-center gap-1 transition-colors ${currentPath === '/profile' ? 'text-primary' : 'text-stone-500 hover:text-stone-300'}`}
            >
              <span className={`material-symbols-outlined ${currentPath === '/profile' ? 'fill-1' : ''}`}>person</span>
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
