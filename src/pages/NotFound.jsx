import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';

export default function NotFound() {
  const { t } = useLang();
  return (
    <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-40 pb-32 min-h-[70vh]">
      <h1 className="font-display text-4xl sm:text-5xl font-bold">{t('notFound.title')}</h1>
      <p className="mt-4 text-dim">{t('notFound.body')}</p>
      <Link to="/" className="mt-8 inline-block rounded-md bg-accent text-on-accent px-5 py-3 font-medium">
        {t('notFound.back')}
      </Link>
    </main>
  );
}
