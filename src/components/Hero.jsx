import { motion } from 'framer-motion';
import { Mail, ArrowRight, CircleDot } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons.jsx';
import { useLang } from '../context/LangContext.jsx';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { socials } from '../data/content.js';

export default function Hero() {
  const { t } = useLang();
  const roles = t('hero.roles');
  const typed = useTypewriter(Array.isArray(roles) ? roles : [roles]);
  const stats = t('hero.stats');

  return (
    <section
      id="home"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 grid-noise text-ink-light-dim dark:text-ink-dim opacity-40 pointer-events-none" />
      {/* Local hero orbs — complement the global BackgroundEffects */}
      <div className="absolute -top-40 -right-24 w-[500px] h-[500px] rounded-full bg-signal-500/[0.08] blur-[80px] pointer-events-none" style={{ animation: 'orb-drift-2 18s ease-in-out infinite' }} />
      <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-mint-500/[0.07] blur-[70px] pointer-events-none" style={{ animation: 'orb-drift-3 24s ease-in-out 4s infinite' }} />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="font-mono text-sm text-signal-500 mb-4">{t('hero.eyebrow')}</p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-ink-light dark:text-ink-dark">
            Huynh Le Hoan
          </h1>
          <div className="mt-3 h-9 sm:h-10">
            <span className="font-display text-xl sm:text-2xl text-ink-light-dim dark:text-ink-dim">
              {typed}
              <span className="blink-caret" />
            </span>
          </div>

          <p className="mt-6 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink-light-dim dark:text-ink-dim">
            {t('hero.bio')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-signal-500 hover:bg-signal-600 text-white px-5 py-3 text-sm font-medium transition-colors"
            >
              {t('hero.ctaProjects')} <ArrowRight size={15} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-ink-light-dim/25 dark:border-ink-dim/25 hover:border-signal-500 hover:text-signal-500 px-5 py-3 text-sm font-medium transition-colors text-ink-light dark:text-ink-dark"
            >
              {t('hero.ctaContact')}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${socials.email}`}
              className="text-ink-light-dim dark:text-ink-dim hover:text-signal-500 transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <div className="group rounded-xl border border-ink-light-dim/15 dark:border-ink-dim/15 bg-paper-50/70 dark:bg-navy-900/70 backdrop-blur-sm shadow-xl shadow-navy-950/5 dark:shadow-black/30 overflow-hidden hover:border-signal-500/30 hover:shadow-signal-500/10 transition-all duration-500">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-light-dim/10 dark:border-ink-dim/10">
              <span className="w-2.5 h-2.5 rounded-full bg-signal-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-ink-light-dim/30 dark:bg-ink-dim/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-mint-500/60" />
              <span className="ml-2 font-mono text-xs text-ink-light-dim dark:text-ink-dim">
                {t('hero.panelTitle')}
              </span>
            </div>
            <div className="p-5 font-mono text-[13px] space-y-3.5">
              {stats.map((s) => (
                <div key={s.label} className="flex items-start justify-between gap-4">
                  <span className="text-ink-light-dim dark:text-ink-dim">{s.label}</span>
                  <span className="text-right text-ink-light dark:text-ink-dark">{s.value}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-ink-light-dim/10 dark:border-ink-dim/10 flex items-center gap-2 text-mint-500">
                <CircleDot size={13} className="animate-pulse" />
                <span>build: passing</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
