import { useEffect } from 'react';
import { useLang } from '../context/LangContext.jsx';
import Hero from '../components/Hero.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Skills from '../components/Skills.jsx';
import About from '../components/About.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  const { t } = useLang();
  const title = t('meta.title');

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
