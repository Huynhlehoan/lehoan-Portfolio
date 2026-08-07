import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { LangProvider } from './context/LangContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import BackgroundEffects from './components/BackgroundEffects.jsx';
import Home from './pages/Home.jsx';
import StudySyncCaseStudy from './pages/StudySyncCaseStudy.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <div className="relative min-h-screen font-body selection:bg-signal-500 selection:text-white">
          {/* Global animated background — fixed, beneath all content */}
          <BackgroundEffects />
          {/* Page content sits above the effects layer */}
          <div className="relative z-10">
            <ScrollManager />
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/studysync" element={<StudySyncCaseStudy />} />
            </Routes>
            <Footer />
          </div>
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}
