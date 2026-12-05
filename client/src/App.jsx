import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import GamingIntroLoader from './components/common/GamingIntroLoader';
import { ThemeProvider } from './context/ThemeContext';

// Route-level code splitting with React.lazy
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Games = lazy(() => import('./pages/Games'));
const Assets = lazy(() => import('./pages/Assets'));
const Tools = lazy(() => import('./pages/Tools'));
const Contact = lazy(() => import('./pages/Contact'));

// Gaming-themed Suspense Loader
function PageLoader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#090A0F]">
      <div className="relative flex items-center justify-center w-14 h-14 mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-[#232936]" />
        <div className="absolute inset-0 rounded-full border-2 border-[#B7FF3C] border-t-transparent animate-spin" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#B7FF3C] animate-pulse" />
      </div>
      <span className="text-xs font-mono tracking-widest text-[#B7FF3C] uppercase animate-pulse">
        Initializing Sector...
      </span>
    </div>
  );
}

// 404 Not Found Page Component
function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 pt-28 pb-16 bg-[#090A0F]">
      <div className="w-16 h-16 rounded-2xl bg-[#11141B] border border-[#B7FF3C]/30 flex items-center justify-center text-[#B7FF3C] font-mono font-bold text-2xl mb-4 shadow-[0_0_20px_rgba(183,255,60,0.2)]">
        404
      </div>
      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-white mb-2">
        Coordinates Lost In The Void
      </h1>
      <p className="text-sm text-[#A1A8B5] max-w-md mb-6 leading-relaxed">
        The sector you are attempting to traverse does not exist or has been warped out of game memory.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-[#B7FF3C] text-[#090A0F] font-heading font-bold text-sm tracking-wide hover:bg-[#C6FF59] transition-all shadow-[0_0_15px_rgba(183,255,60,0.4)]"
      >
        Return to Studio Base
      </Link>
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <ThemeProvider>
      {showIntro && <GamingIntroLoader onComplete={() => setShowIntro(false)} />}
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-[#090A0F] text-[#F5F7FA] flex flex-col selection:bg-[#B7FF3C] selection:text-[#090A0F] transition-colors duration-300">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/games" element={<Games />} />
                <Route path="/assets" element={<Assets />} />
                <Route path="/tools" element={<Tools />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
      <Analytics />
    </ThemeProvider>
  );
}
