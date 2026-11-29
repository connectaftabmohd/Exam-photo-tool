import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Analytics } from './components/Analytics';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TOOLS } from './data/tools';
import { Home } from './pages/Home';

const AllTools = lazy(() => import('./pages/AllTools').then((m) => ({ default: m.AllTools })));
const ExamTools = lazy(() => import('./pages/ExamTools').then((m) => ({ default: m.ExamTools })));
const PhotoTools = lazy(() => import('./pages/PhotoTools').then((m) => ({ default: m.PhotoTools })));
const PDFTools = lazy(() => import('./pages/PDFTools').then((m) => ({ default: m.PDFTools })));
const ToolPage = lazy(() => import('./pages/ToolPage').then((m) => ({ default: m.ToolPage })));
const BlogList = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogList })));
const BlogArticle = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogArticle })));

const AboutPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.TermsPage })));
const DisclaimerPage = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.DisclaimerPage }))
);
const HowToUsePage = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.HowToUsePage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500">
      Loading page…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Analytics />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172033]">
        <Header />
        <main className="flex-1">
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Main Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/all-tools" element={<AllTools />} />
                <Route path="/exam-tools" element={<ExamTools />} />
                <Route path="/photo-tools" element={<PhotoTools mode="photo" />} />
                <Route path="/signature-tools" element={<PhotoTools mode="signature" />} />
                <Route path="/pdf-tools" element={<PDFTools />} />
                <Route path="/image-conversion-tools" element={<PhotoTools mode="conversion" />} />

                {/* All 20 Individual SEO Tool Routes */}
                {TOOLS.map((tool) => (
                  <Route
                    key={tool.id}
                    path={tool.slug}
                    element={<ToolPage slug={tool.slug} />}
                  />
                ))}

                {/* Blog Routes */}
                <Route path="/blog" element={<BlogList />} />
                <Route path="/blog/:slug" element={<BlogArticle />} />

                {/* Info & Legal Routes */}
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="/how-to-use" element={<HowToUsePage />} />

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
