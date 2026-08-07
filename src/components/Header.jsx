import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Download, Languages } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLang } from '../context/LangContext.jsx';

const sections = ['home', 'skills', 'projects', 'about', 'blog', 'contact'];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const hrefFor = (section) => (section === 'home' ? '/' : isHome ? `#${section}` : `/#${section}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-paper-50/90 dark:bg-navy-950/85 backdrop-blur-md border-b border-ink-light-dim/10 dark:border-ink-dim/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="/"
          className="font-mono text-sm sm:text-base font-semibold tracking-tight text-ink-light dark:text-ink-dark"
        >
          <span className="text-signal-500">&gt;</span> hoan<span className="text-signal-500">_</span>dev
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {sections.map((s) => (
            <a
              key={s}
              href={hrefFor(s)}
              className="font-mono text-[13px] uppercase tracking-wide text-ink-light-dim dark:text-ink-dim hover:text-signal-500 dark:hover:text-signal-400 transition-colors"
            >
              {t(`nav.${s}`)}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md font-mono text-xs text-ink-light-dim dark:text-ink-dim hover:text-signal-500 dark:hover:text-signal-400 hover:bg-ink-light-dim/5 dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle language"
          >
            <Languages size={14} />
            {lang.toUpperCase()}
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md text-ink-light-dim dark:text-ink-dim hover:text-signal-500 dark:hover:text-signal-400 hover:bg-ink-light-dim/5 dark:hover:bg-white/5 transition-colors"
            aria-label={theme === 'dark' ? t('themeToggle.light') : t('themeToggle.dark')}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="/cv/Huynh_Le_Hoan_CV.pdf"
            download
            className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-signal-500 hover:bg-signal-600 text-white text-xs font-mono font-medium px-3.5 py-2 transition-colors"
          >
            <Download size={13} />
            {t('nav.cv')}
          </a>
        </div>

        <button
          className="md:hidden p-2 text-ink-light dark:text-ink-dark"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-paper-50 dark:bg-navy-950 border-b border-ink-light-dim/10 dark:border-ink-dim/10"
          >
            <div className="px-5 py-4 flex flex-col gap-4">
              {sections.map((s) => (
                <a
                  key={s}
                  href={hrefFor(s)}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm uppercase tracking-wide text-ink-light-dim dark:text-ink-dim hover:text-signal-500"
                >
                  {t(`nav.${s}`)}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-md font-mono text-xs border border-ink-light-dim/20 dark:border-ink-dim/20"
                >
                  <Languages size={14} /> {lang.toUpperCase()}
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-md border border-ink-light-dim/20 dark:border-ink-dim/20"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a
                  href="/cv/Huynh_Le_Hoan_CV.pdf"
                  download
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-signal-500 text-white text-xs font-mono font-medium px-3.5 py-2"
                >
                  <Download size={13} /> {t('nav.cv')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
