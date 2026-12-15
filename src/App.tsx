import { useEffect, useState } from 'react';

import { useAppSelector } from './store/hooks';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Settings from './components/Settings';
import TripEditor from './components/TripEditor';

import './styles/App.css';

import useMessages from './locales/useMessages';

function App() {
  const language = useAppSelector((state) => state.settings.language);
  const themePreference = useAppSelector((state) => state.settings.themePreference);

  const { app: messages } = useMessages();

  useEffect(() => {
    document.documentElement.lang = language;

    localStorage.setItem('travel-planner-language', language);
  }, [language]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    localStorage.setItem('travel-planner-theme', themePreference);

    function applyTheme() {
      let resolvedTheme = themePreference;

      if (themePreference === 'system'){
        resolvedTheme = mediaQuery.matches ? 'dark' : 'light';
      }

      document.documentElement.dataset.theme = resolvedTheme;
    };

    applyTheme();

    mediaQuery.addEventListener('change', applyTheme);

    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [themePreference]);

  const [isSettingsOpen, setIsSettingsOpen] = useState(
    () => window.location.hash === '#settings'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsSettingsOpen(window.location.hash === '#settings');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeMenuVision = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <Header
        onOpenMenu={changeMenuVision}
      />

      {isMenuOpen && (
        <div className='menu-overlay'>
          <div className='menu-overlay__panel'>
            <button
              type="button"
              className='no-button sidebar__close-button'
              aria-label={messages.closeMenu}
              onClick={changeMenuVision}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 5L10 10M10 10L15 15M10 10L15 5M10 10L5 15"
                  stroke="currentColor"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <Sidebar variant='drawer' />
          </div>
        </div>
      )}

      <div className='app-layout'>
        <Sidebar />
        
        <div
          className='app-layout__editor'
          hidden={isSettingsOpen}
        >
          <TripEditor />
        </div>

        {isSettingsOpen && <Settings />}
      </div>
    </>
  )
};

export default App;
