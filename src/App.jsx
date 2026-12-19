import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Program from './pages/Program.jsx';
import Course from './pages/Course.jsx';
import Calendar from './pages/Calendar.jsx';
import Team from './pages/Team.jsx';
import NotFound from './pages/NotFound.jsx';
import { useLang } from './i18n/LangContext.jsx';
import { UI } from './i18n/ui.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const { t } = useLang();
  return (
    <>
      <a className="skip-link" href="#main">{t(UI.skip)}</a>
      <ScrollToTop />
      <Header />
      <main id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/program" element={<Program />} />
          <Route path="/courses/:slug" element={<Course />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/team" element={<Team />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
