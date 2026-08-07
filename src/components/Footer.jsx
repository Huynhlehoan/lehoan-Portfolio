import { useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons.jsx';
import { useLang } from '../context/LangContext.jsx';
import { socials } from '../data/content.js';

const links = ['home', 'skills', 'projects', 'about', 'blog', 'contact'];

export default function Footer() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const hrefFor = (section) => (section === 'home' ? '/' : isHome ? `#${section}` : `/#${section}`);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-light-dim/10 dark:border-ink-dim/10 py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-3 gap-10">
          <div>
            <p className="font-mono text-sm font-semibold text-ink-light dark:text-ink-dark">
              <span className="text-signal-500">&gt;</span> hoan_dev
            </p>
            <p className="mt-2 text-sm text-ink-light-dim dark:text-ink-dim max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-dim dark:text-ink-dim mb-3">
              {t('footer.quickLinks')}
            </p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l}>
                  <a
                    href={hrefFor(l)}
                    className="text-sm text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
                  >
                    {t(`nav.${l}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-dim dark:text-ink-dim mb-3">
              {t('footer.elsewhere')}
            </p>
            <div className="flex items-center gap-4">
              <a href={socials.github} target="_blank" rel="noreferrer" className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href={`mailto:${socials.email}`} className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-light-dim/10 dark:border-ink-dim/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs text-ink-light-dim dark:text-ink-dim">
            © {year} Huynh Le Hoan. {t('footer.rights')}
          </p>
          <p className="font-mono text-xs text-ink-light-dim/70 dark:text-ink-dim/60">
            React · Vite · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
