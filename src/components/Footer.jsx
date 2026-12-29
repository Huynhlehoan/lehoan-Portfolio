import { socials } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm text-dim">
        <p>© {new Date().getFullYear()} Huynh Le Hoan</p>
        <div className="flex gap-6">
          <a href={socials.github} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a>
          <a href={`mailto:${socials.email}`} className="hover:text-ink">Email</a>
        </div>
      </div>
    </footer>
  );
}
