import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header, BottomNav, Footer } from '../components/Shell';
import { GoogleHandoff } from '../components/GoogleHandoff';
import Intro from '../features/Intro';
import { ReviewPrompt } from '../components/ReviewPrompt';
import Home from '../features/Home';
import { session } from '../lib/storage';
import { useI18n } from '../i18n/I18n';

const Products = lazy(() => import('../features/Products'));
const Garage = lazy(() => import('../features/Garage'));
const Build = lazy(() => import('../features/Build'));
const Quote = lazy(() => import('../features/Quote'));
const Gallery = lazy(() => import('../features/Gallery'));
const Review = lazy(() => import('../features/Review'));
const Visit = lazy(() => import('../features/Visit'));
const Privacy = lazy(() => import('../features/Privacy'));

function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="h-display text-7xl italic text-orange">404</div>
      <h1 className="h-display mt-4 text-3xl italic">{t('not_found')}</h1>
      <a href="/" className="btn-orange mt-6">{t('go_home')}</a>
    </div>
  );
}

/** Focused flows hide the bottom nav and footer so the rider sees one thing at a time. */
const FOCUS = ['/review', '/garage', '/build', '/quote'];

export default function App() {
  const loc = useLocation();
  const [intro, setIntro] = useState(() => loc.pathname === '/' && !session.get('intro'));
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => { if (new URLSearchParams(loc.search).has('intro')) setIntro(true); }, [loc.search]);
  const focus = FOCUS.includes(loc.pathname);
  const [prompt, setPrompt] = useState(false);
  const done = useCallback(() => {
    session.set('intro', '1'); setIntro(false);
    // invite a review once per session, a beat after the intro hands over to the homepage
    if (!session.get('prompt')) setTimeout(() => { if (location.pathname === '/') setPrompt(true); }, 650);
  }, []);
  const closePrompt = useCallback(() => { session.set('prompt', '1'); setPrompt(false); }, []);

  return (
    <div className="min-h-dvh">
      <AnimatePresence>{intro && <Intro onDone={done} />}</AnimatePresence>
      <Header />
      <main id="main" className={focus ? '' : 'pb-24 lg:pb-10'}>
        <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-10"><div className="h-40 animate-pulse rounded-2xl bg-graphite-2" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/garage" element={<Garage />} />
            <Route path="/build" element={<Build />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/review" element={<Review />} />
            <Route path="/visit" element={<Visit />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!focus && <Footer />}
      {!focus && <BottomNav />}
      <AnimatePresence>{prompt && !intro && <ReviewPrompt onClose={closePrompt} />}</AnimatePresence>
      <GoogleHandoff />
    </div>
  );
}
