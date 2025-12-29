import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if already logged in
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await login();
      navigate('/home');
    } catch (err) {
      setError('Sign in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-bg-dark">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/50 via-bg-dark/80 to-bg-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-grow justify-between px-6 py-12 max-w-md mx-auto w-full">
        {/* Logo & Branding */}
        <div className="flex flex-col items-center text-center pt-16">
          <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/20 backdrop-blur-sm mb-6 border border-primary/30 shadow-[0_0_30px_rgba(236,91,19,0.4)]">
            <span className="material-symbols-outlined text-primary text-4xl">restaurant_menu</span>
          </div>
          <h1 className="text-white tracking-tight text-4xl font-extrabold leading-tight mb-2">
            FlavorQuest
          </h1>
          <p className="text-stone-400 text-base font-normal max-w-xs">
            Discover 100+ authentic South Indian recipes in Tamil & English
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-4 mt-12">
          {[
            { icon: 'menu_book', text: '100+ Authentic Recipes' },
            { icon: 'translate', text: 'Tamil & English Support' },
            { icon: 'favorite', text: 'Save Your Favorites' },
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-xl bg-surface-dark/50 backdrop-blur-sm border border-white/5">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <span className="material-symbols-outlined text-primary">{feature.icon}</span>
              </div>
              <span className="text-stone-300 font-medium">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Login Section */}
        <div className="flex flex-col gap-4 mt-auto">
          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
              {error}
            </div>
          )}
          
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="relative overflow-hidden flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-white text-gray-800 font-semibold text-base shadow-lg shadow-black/20 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-gray-400 border-t-primary rounded-full animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                {/* Google Icon */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <p className="text-center text-[10px] uppercase tracking-widest text-white/30 font-semibold mt-4">
            By continuing, you agree to our Terms of Service
          </p>
          
          <div className="h-1 w-12 bg-white/10 mx-auto rounded-full mt-2" />
        </div>
      </div>
    </div>
  );
};

export default Login;
