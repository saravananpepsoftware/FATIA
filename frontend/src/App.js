import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import ExecutiveLoader from './components/ExecutiveLoader/ExecutiveLoader';

const About = lazy(() => import('./pages/About/About'));
const Members = lazy(() => import('./pages/Members/Members'));
const HonouraryMembers = lazy(() => import('./pages/HonouraryMembers/HonouraryMembers'));
const Board = lazy(() => import('./pages/Board/Board'));
const PastTermsBoard = lazy(() => import('./pages/PastTermsBoard/PastTermsBoard'));
const Events = lazy(() => import('./pages/Events/Events'));
const Fair = lazy(() => import('./pages/Fair/Fair'));
const FairYearPage = lazy(() => import('./pages/FairYearPage/FairYearPage'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const SocialWelfare = lazy(() => import('./pages/SocialWelfare/SocialWelfare'));
const IndustrialSeminar = lazy(() => import('./pages/IndustrialSeminar/IndustrialSeminar'));
const Activities = lazy(() => import('./pages/Activities/Activities'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

function shouldShowIntroLoader() {
  try {
    return window.location.pathname === '/' && !sessionStorage.getItem('fatia_intro_seen');
  } catch {
    return false;
  }
}

function App() {
  const [loading, setLoading] = useState(shouldShowIntroLoader);

  const handleLoaderComplete = () => {
    try {
      sessionStorage.setItem('fatia_intro_seen', '1');
    } catch {
      // Ignore storage errors in restricted environments
    }
    setLoading(false);
  };

  return (
    <>
      {loading && <ExecutiveLoader onComplete={handleLoaderComplete} />}

      <Router>
        <ScrollToTop />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh'
          }}
        >
          <Header />
          <div style={{ flex: 1 }}>
            <Suspense fallback={<div className="route-loading-fallback" aria-busy="true" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/members" element={<Members />} />
                <Route path="/members/honorary" element={<HonouraryMembers />} />
                <Route path="/members/honourary" element={<HonouraryMembers />} />
                <Route path="/honorary-members" element={<HonouraryMembers />} />
                <Route path="/honourary-members" element={<HonouraryMembers />} />
                <Route path="/board" element={<Board />} />
                <Route path="/board/past-terms" element={<PastTermsBoard />} />
                <Route path="/board/past" element={<PastTermsBoard />} />
                <Route path="/past-terms" element={<PastTermsBoard />} />
                <Route path="/events" element={<Events />} />
                <Route path="/fair" element={<Fair />} />
                <Route path="/fair/:year" element={<FairYearPage />} />
                <Route path="/social-welfare" element={<SocialWelfare />} />
                <Route path="/industrial-seminar" element={<IndustrialSeminar />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </Router>
    </>
  );
}

export default App;
