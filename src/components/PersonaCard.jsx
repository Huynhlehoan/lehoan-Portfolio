import { motion } from 'framer-motion';

export default function PersonaCard({ persona, image, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="rounded-xl border border-ink-light-dim/12 dark:border-ink-dim/12 bg-paper-50 dark:bg-navy-900 overflow-hidden"
    >
      <div className="bg-white">
        <img src={image} alt={`Persona: ${persona.name}`} className="w-full h-auto block" loading="lazy" />
      </div>
      <div className="p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-signal-500 mb-1">
          {persona.segment}
        </p>
        <h4 className="font-display text-lg font-semibold text-ink-light dark:text-ink-dark">
          {persona.name}
        </h4>
        <p className="mt-1 text-xs text-ink-light-dim dark:text-ink-dim">
          {persona.age} · {persona.role} · {persona.location}
        </p>
        <p className="mt-3 text-[13.5px] italic leading-relaxed text-ink-light-dim dark:text-ink-dim">
          {persona.quote}
        </p>
      </div>
    </motion.div>
  );
}
