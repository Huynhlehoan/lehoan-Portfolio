import Hero from '../components/Hero.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import About from '../components/About.jsx';
import Blog from '../components/Blog.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Blog />
      <Contact />
    </main>
  );
}
