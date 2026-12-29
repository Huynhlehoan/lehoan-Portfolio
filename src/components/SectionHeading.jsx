export default function SectionHeading({ title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl sm:text-[2.75rem] leading-tight font-bold tracking-tight">{title}</h2>
      {children && <p className="mt-3 text-dim leading-relaxed">{children}</p>}
    </div>
  );
}
