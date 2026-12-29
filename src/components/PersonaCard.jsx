export default function PersonaCard({ persona, image }) {
  return (
    <div
      className="rounded-md border border-line bg-surface overflow-hidden"
    >
      <div className="bg-white">
        <img src={image} alt={`Persona: ${persona.name}`} className="w-full h-auto block" loading="lazy" />
      </div>
      <div className="p-5">
        <p className="text-[13px] text-accent mb-1">
          {persona.segment}
        </p>
        <h4 className="font-display text-lg font-semibold text-ink">
          {persona.name}
        </h4>
        <p className="mt-1 text-xs text-dim">
          {persona.age} · {persona.role} · {persona.location}
        </p>
        <p className="mt-3 text-[13.5px] italic leading-relaxed text-dim">
          {persona.quote}
        </p>
      </div>
    </div>
  );
}
