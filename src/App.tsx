import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import ScrollToTop from "@/components/ScrollToTop";
import { PreviewLockProvider } from "@/components/PreviewLockContext";
import PreviewTopBar from "@/components/PreviewTopBar";
import PreviewPopup from "@/components/PreviewPopup";
import PreviewRouteWatcher from "@/components/PreviewRouteWatcher";
import Index from "./pages/Index";
import Beers from "./pages/Beers";
import AllBeers from "./pages/AllBeers";
import FoodMenu from "./pages/FoodMenu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import SitemapPage from "./pages/Sitemap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PreviewLockProvider>
          <PreviewTopBar />
          <PreviewRouteWatcher />
          <PreviewPopup />
          <ScrollToTop />
          <div style={{ paddingTop: '40px' }}>
            <Header />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/beers" element={<Beers />} />
              <Route path="/all-beers" element={<AllBeers />} />
              <Route path="/menu" element={<FoodMenu />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact-us" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
          <StickyCTA />
        </PreviewLockProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
