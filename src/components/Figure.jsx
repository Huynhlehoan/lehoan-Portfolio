export default function Figure({ src, alt, caption, wide = true }) {
  return (
    <figure
      className={wide ? 'w-full' : 'w-full max-w-2xl mx-auto'}
    >
      <div className="rounded-md overflow-hidden border border-line bg-white">
        <img src={src} alt={alt} className="w-full h-auto block" loading="lazy" />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[13px] text-dim leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
