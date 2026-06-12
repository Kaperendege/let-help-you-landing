import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { Tracking } from "./components/Tracking";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import { HelmetProvider } from "react-helmet-async";

// Lazy load components for performance
const Home = lazy(() => import("./pages/Home").then(m => ({ default: m.Home })));
const Blog = lazy(() => import("./pages/Blog").then(m => ({ default: m.Blog })));
const AboutUs = lazy(() => import("./pages/AboutUs").then(m => ({ default: m.AboutUs })));
const CorporateEvents = lazy(() => import("./pages/CorporateEvents").then(m => ({ default: m.CorporateEvents })));
const CorporateWellness = lazy(() => import("./pages/CorporateWellness").then(m => ({ default: m.CorporateWellness })));
const KinetiqFitCart = lazy(() => import("./pages/KinetiqFitCart").then(m => ({ default: m.KinetiqFitCart })));
const Programmes = lazy(() => import("./pages/Programmes").then(m => ({ default: m.Programmes })));
const Armoury = lazy(() => import("./pages/Armoury").then(m => ({ default: m.Armoury })));
const Shop = lazy(() => import("./pages/Shop").then(m => ({ default: m.Shop })));
const GalleryPage = lazy(() => import("./pages/GalleryPage").then(m => ({ default: m.GalleryPage })));
const EventsPage = lazy(() => import("./pages/Events").then(m => ({ default: m.EventsPage })));
const ContactPage = lazy(() => import("./pages/Contact").then(m => ({ default: m.ContactPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function PageLoader() {
  return (
    <div className="flex h-[60vh] w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Tracking />
        <ScrollToTop />
        <div className="min-h-screen font-sans selection:bg-primary selection:text-white">
          <Navbar />
          <main className="relative">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/programmes" element={<Programmes />} />
                <Route path="/corporate-events" element={<CorporateEvents />} />
                <Route path="/corporate-wellness" element={<CorporateWellness />} />
                <Route path="/kinetiq-fit-cart" element={<KinetiqFitCart />} />
                <Route path="/armoury" element={<Armoury />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/upcoming" element={<EventsPage />} />
                <Route path="/events/past" element={<EventsPage />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<Blog />} />
                <Route path="/journal" element={<Blog />} />
                <Route path="/journal/:slug" element={<Blog />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <WhatsAppButton />
          <Toaster position="bottom-right" />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
