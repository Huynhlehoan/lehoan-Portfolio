import { createContext, useContext, useEffect, useState } from 'react';
import { dict } from '../data/content.js';

const LangContext = createContext(null);

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem('hlh-lang');
  if (saved === 'en' || saved === 'vi') return saved;
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    window.localStorage.setItem('hlh-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === 'en' ? 'vi' : 'en'));

  const t = (key) => {
    const parts = key.split('.');
    let node = dict[lang];
    for (const p of parts) {
      node = node?.[p];
    }
    return node ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
