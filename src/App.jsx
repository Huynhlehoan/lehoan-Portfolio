import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { LangProvider } from './context/LangContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

const MindCareCaseStudy = lazy(() => import('./pages/MindCareCaseStudy.jsx'));
const ProductCaseStudy = lazy(() => import('./pages/ProductCaseStudy.jsx'));
const StudySyncCaseStudy = lazy(() => import('./pages/StudySyncCaseStudy.jsx'));

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <ScrollManager />
        <Header />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/mindcare" element={<MindCareCaseStudy />} />
            <Route path="/projects/mistwing" element={<ProductCaseStudy key="mistwing" id="mistwing" />} />
            <Route path="/projects/hiennang" element={<ProductCaseStudy key="hiennang" id="hiennang" />} />
            <Route path="/projects/studysync" element={<StudySyncCaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </LangProvider>
    </ThemeProvider>
  );
}
