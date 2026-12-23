import { PACKAGES } from "./data/catalogData";
import { ARTICLES } from "./data/articles";
import { pages, metadata } from "./data/seo";
import PageSkeleton from './components/common/PageSkeleton';
import Toast from "./components/common/Toast";
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/organisms/Navbar';
import Footer from './components/organisms/Footer';
import HomePage from './pages/HomePage';
import ErrorBoundary from './components/common/ErrorBoundary';
import ScrollEnhancements from './components/common/ScrollEnhancements';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { SYSTEM_CONFIG } from './constants/systemConfig';
import './App.css';

// Code-split all subpages so initial homepage bundle remains ultra-lean
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const SimulationPage = lazy(() => import("./pages/SimulationPage"));
const PackageDetail = lazy(() => import("./pages/PackageDetail"));
const GuidePage = lazy(() => import("./pages/GuidePage"));
const GlossaryPage = lazy(() => import("./pages/GlossaryPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const ServerExclusionPage = lazy(() => import('./pages/ServerExclusionPage'));
const WorkflowPage = lazy(() => import('./pages/WorkflowPage'));
const OrderBriefPage = lazy(() => import('./pages/OrderBriefPage'));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const TermsPrivacyPage = lazy(() => import('./pages/TermsPrivacyPage'));
const ErrorPage = lazy(() => import('./pages/ErrorPage'));

// Scroll to top on route change
function ScrollToTop() {
  const { pathname, search } = useLocation();
  const previousPath = React.useRef(pathname);

  useEffect(() => {
    const { title, description, canonical, robots, schema, image } = metadata(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = canonical;
    document.getElementById("site-schema").textContent = schema;
    for (const [key,value] of Object.entries({
      description, robots, "og:title": title, "twitter:title": title, "og:url": canonical,
      "og:image": image, "twitter:image": image, "og:image:alt": title, "twitter:image:alt": title,
      "og:description": description, "twitter:description": description
    })) {
      document.querySelector(`meta[name="${key}"],meta[property="${key}"]`).content = value;
    }
  }, [pathname]);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      document.getElementById("main-content")?.focus({ preventScroll:true });
      previousPath.current = pathname;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search]);

  return null;
}

// Mount inside Suspense so the destination exists even on a cold route load.
function RouteFeedback() {
  const {hash, key, pathname} = useLocation();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.getElementById("studio-intro")) return;
    const page = document.getElementById("main-content");
    const fade = page?.animate?.([{opacity:0.55}, {opacity:1}], {
      duration:180, easing:"ease-out"
    });
    return () => fade?.cancel();
  }, [pathname]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({block:"start"});
  }, [hash, key]);
  return null;
}

function AppContent() {
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const location = useLocation();

  // Initialize smooth scroll reveal observer across all pages
  useScrollAnimation();

  const handleSelectPackage = (packageId) => {
    setSelectedPackageId(packageId);
  };

  // 1. Real-time Maintenance Mode check (HTTP 503)
  if (SYSTEM_CONFIG.MAINTENANCE_MODE) {
    return (
      <Suspense fallback={<PageSkeleton />}>
        <ErrorPage defaultCode={503} />
      </Suspense>
    );
  }

  if (location.pathname === "/" && location.hash === "#eksklusi-server") {
    return <Navigate to="/eksklusi-server" replace/>;
  }
  if (location.pathname === "/" && location.hash === "#portofolio") {
    return <Navigate to="/portofolio" replace/>;
  }
  if (location.pathname === "/paket" && location.hash === "#kalkulator") {
    return <Navigate to={"/simulasi" + location.search} replace/>;
  }
  const currentPath = location.pathname.replace(/\/$/, "") || "/";
  const isErrorPage = !Object.hasOwn(pages, currentPath);

  return (
    <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a className="skip-main" href="#main-content">Lewati ke konten utama</a>
      {/* Dynamic Scroll Enhancements: Top Progress Line + Floating Back-to-Top */}
      {!isErrorPage && <ScrollEnhancements />}

      {/* Full-width sticky Navbar - only rendered for standard portal pages */}
      {!isErrorPage && <Navbar />}

      {/* Multi-page Dynamic Body with Suspense code splitting */}
      <main id="main-content" tabIndex={-1} className="studio-main" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portofolio" element={<PortfolioPage onSelectPackage={handleSelectPackage}/>}/>
            <Route path="/simulasi" element={<SimulationPage onSelectPackage={handleSelectPackage}/>}/>
            <Route path="/panduan" element={<GuidePage/>}/>
            <Route path="/glosarium" element={<GlossaryPage/>}/>
            {PACKAGES.map(pkg => <Route key={pkg.id} path={"/paket/" + pkg.id}
              element={<PackageDetail pkg={pkg} onSelectPackage={handleSelectPackage}/>}/>)}
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="/paket" element={<PackagesPage onSelectPackage={handleSelectPackage} />} />
            <Route path="/eksklusi-server" element={<ServerExclusionPage />} />
            <Route path="/alur-sop" element={<WorkflowPage />} />
            <Route path="/pesan" element={<OrderBriefPage preselectedPackageId={selectedPackageId} />} />
            <Route path="/lacak" element={<Navigate to="/pesan" replace />} />
            <Route path="/artikel" element={<ArticlesPage/>}/>
            {ARTICLES.map(article => <Route key={article.slug} path={"/artikel/" + article.slug}
              element={<ArticlePage article={article}/>}/>)}
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/ketentuan" element={<TermsPrivacyPage />} />
            <Route path="/error" element={<ErrorPage defaultCode={404} />} />
            <Route path="/error/:code" element={<ErrorPage />} />
            <Route path="/404" element={<ErrorPage defaultCode={404} />} />
            <Route path="/500" element={<ErrorPage defaultCode={500} />} />
            <Route path="/503" element={<ErrorPage defaultCode={503} />} />
            <Route path="*" element={<ErrorPage defaultCode={404} />} />
          </Routes>
          <RouteFeedback/>
        </Suspense>
      </main>

      {/* Corporate Footer - only rendered for standard portal pages */}
      {!isErrorPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <AppContent />
        <Toast />
      </ErrorBoundary>
    </BrowserRouter>
  );
}
