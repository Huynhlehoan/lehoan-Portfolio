import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}
    >
      <p className="font-mono text-xs uppercase tracking-widest text-signal-500 mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] text-ink-light-dim dark:text-ink-dim leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
