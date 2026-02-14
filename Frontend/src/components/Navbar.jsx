import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/** Notify navbar (and any listener) that auth state changed. Call after login or logout. */
export function notifyAuthChange() {
  window.dispatchEvent(new Event('auth-change'));
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('accessToken'));

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const checkAuth = () => setIsLoggedIn(!!localStorage.getItem('accessToken'));
    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('accessToken'));
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    notifyAuthChange();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 flex justify-between items-center bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="text-xl font-bold text-zinc-900 dark:text-white cursor-pointer tracking-tight" onClick={() => navigate('/')}>
        SocialScheduler
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center p-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <button 
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-full transition-all duration-300 ${theme === 'light' ? 'bg-white text-yellow-500 shadow-sm' : 'text-zinc-400 hover:text-zinc-600'}`}
            aria-label="Light Mode"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-full transition-all duration-300 ${theme === 'dark' ? 'bg-zinc-800 text-indigo-400 shadow-sm' : 'text-zinc-400 hover:text-zinc-300'}`}
            aria-label="Dark Mode"
          >
             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
        </div>
        
        {isLoggedIn ? (
          <>
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors"
            >
              Dashboard
            </button>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-sm shadow-indigo-500/20"
            >
              Logout
            </button>
          </>
        ) : (
          <button 
            onClick={() => navigate('/login')}
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-sm shadow-indigo-500/20"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
