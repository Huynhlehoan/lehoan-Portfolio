import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLang } from '../context/LangContext.jsx';
import { CV_PATH } from '../lib/checks.js';

const sections = ['projects', 'experience', 'skills', 'about', 'contact'];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const controls = (
    <>
      <button
        onClick={toggleLang}
        className="min-w-11 h-11 px-2 rounded-md text-sm font-medium text-dim hover:text-ink"
        aria-label={t('nav.lang')}
        title={t('nav.lang')}
      >
        {lang === 'en' ? 'VI' : 'EN'}
      </button>
      <button
        onClick={toggleTheme}
        className="w-11 h-11 grid place-items-center rounded-md text-dim hover:text-ink"
        aria-label={t(theme === 'dark' ? 'themeToggle.light' : 'themeToggle.dark')}
      >
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" onClick={close} className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
          Huynh Le Hoan
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {sections.map((s) => (
            <Link key={s} to={`/#${s}`} className="text-[15px] text-dim hover:text-ink">
              {t(`nav.${s}`)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          {controls}
          <a href={CV_PATH} download className="hidden sm:inline-block ml-2 rounded-md border border-ink px-4 py-2 text-sm font-medium hover:bg-ink hover:text-bg">
            {t('nav.cv')}
          </a>
          <button
            className="lg:hidden w-11 h-11 grid place-items-center -mr-2"
            onClick={() => setOpen((o) => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line px-5 sm:px-8 py-3 flex flex-col">
          {sections.map((s) => (
            <Link key={s} to={`/#${s}`} onClick={close} className="py-3 text-lg">
              {t(`nav.${s}`)}
            </Link>
          ))}
          <a href={CV_PATH} download onClick={close} className="py-3 text-lg text-accent">
            {t('nav.cv')}
          </a>
        </nav>
      )}
    </header>
  );
}
