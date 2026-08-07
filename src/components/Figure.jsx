import { motion } from 'framer-motion';

export default function Figure({ src, alt, caption, wide = true }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={wide ? 'w-full' : 'w-full max-w-2xl mx-auto'}
    >
      <div className="rounded-xl overflow-hidden border border-ink-light-dim/12 dark:border-ink-dim/12 bg-white">
        <img src={src} alt={alt} className="w-full h-auto block" loading="lazy" />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[13px] text-ink-light-dim dark:text-ink-dim leading-relaxed">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
