import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { blogPosts } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';

export default function Blog() {
  const { t, lang } = useLang();

  return (
    <section id="blog" className="py-24 sm:py-28 bg-ink-light-dim/[0.025] dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow={t('blog.eyebrow')} title={t('blog.title')} subtitle={t('blog.subtitle')} />

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 p-5 flex flex-col hover:border-signal-500/40 transition-colors cursor-default"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-ink-light-dim dark:text-ink-dim">
                <span className="text-signal-500">{post.tag}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink-light dark:text-ink-dark">
                {post.title[lang]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-light-dim dark:text-ink-dim flex-1">
                {post.excerpt[lang]}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-ink-light-dim dark:text-ink-dim group-hover:text-signal-500 transition-colors">
                {t('blog.readMore')} <ArrowUpRight size={12} />
              </span>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-xs text-ink-light-dim dark:text-ink-dim">
          {t('blog.comingSoon')}
        </p>
      </div>
    </section>
  );
}
