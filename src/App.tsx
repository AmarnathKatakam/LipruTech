import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Analytics } from "@/components/SEO";

// Route-level code splitting keeps the initial bundle smaller.
const Chatbot = lazy(() => import("@/components/Chatbot"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Technologies = lazy(() => import("./pages/Technologies"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Shared query client for future server-state features across the app.
const queryClient = new QueryClient();

// Global fallback shown while lazily loaded pages are resolving.
const routeFallback = (
  <div className="flex min-h-[40vh] items-center justify-center px-4 py-20 text-sm text-muted-foreground">
    Loading page...
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Global Analytics And Notifications */}
      <Analytics />
      <Toaster />
      <Sonner />
      {/* Router Shell */}
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          {/* Accessibility Skip Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg"
          >
            Skip to main content
          </a>
          {/* Persistent Site Chrome */}
          <Navbar />
          {/* Primary Page Outlet */}
          <main id="main-content" className="flex-1">
            <Suspense fallback={routeFallback}>
              {/* Application Routes */}
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/technologies" element={<Technologies />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          {/* Persistent Footer */}
          <Footer />
          {/* Deferred Chatbot Mount */}
          <Suspense fallback={null}>
            <Chatbot />
          </Suspense>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
