import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { routerBasename } from "./utils/assetUrl";
import { CatalogProvider } from "./context/CatalogContext";
import { ToastProvider } from "./context/ToastContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import { TopBar } from "./components/layout/TopBar";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { CartDrawer } from "./components/layout/CartDrawer";
import { SearchModal } from "./components/layout/SearchModal";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { ProductPage } from "./pages/ProductPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AboutPage } from "./pages/institutional/AboutPage";
import { FaqPage } from "./pages/institutional/FaqPage";
import { ReturnsPage } from "./pages/institutional/ReturnsPage";
import { PrivacyPage } from "./pages/institutional/PrivacyPage";
import { TermsPage } from "./pages/institutional/TermsPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <ScrollToTop />
      <TopBar />
      <Header onOpenSearch={openSearch} />

      <main id="conteudo-principal" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/produto/:slug" element={<ProductPage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/ajuda" element={<FaqPage />} />
          <Route path="/trocas-e-devolucoes" element={<ReturnsPage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="/termos" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <CartDrawer />
      <SearchModal open={isSearchOpen} onClose={closeSearch} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <ThemeProvider>
        <CatalogProvider>
          <ToastProvider>
            <FavoritesProvider>
              <CartProvider>
                <AppShell />
              </CartProvider>
            </FavoritesProvider>
          </ToastProvider>
        </CatalogProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
