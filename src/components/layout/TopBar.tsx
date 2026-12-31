import { useState } from "react";
import { BadgeCheck, Truck, X } from "lucide-react";
import { siteConfig } from "../../config/site";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

const SESSION_KEY = "digitenda:topbar-dismissed";

export function TopBar() {
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const [visible, setVisible] = useState<boolean>(() => {
    if (!siteConfig.topBar.enabled) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  function handleClose() {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessão sem storage: mantém fechado em memória
    }
  }

  return (
    <div className="relative z-50 bg-brand text-white" role="region" aria-label="Avisos da loja">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-10 py-2 text-xs font-medium sm:justify-between sm:px-8 lg:px-10">
        <p className="flex items-center gap-1.5 text-center sm:text-left">
          <BadgeCheck className="hidden h-3.5 w-3.5 shrink-0 text-amber-300 sm:inline" aria-hidden="true" />
          <span>{siteConfig.topBar.message}</span>
        </p>
        <p className="hidden items-center gap-1.5 md:flex">
          <Truck className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
          <span>{hasCartpanda ? "Condições de frete e parcelamento calculadas no checkout Cartpanda" : siteConfig.topBar.secondaryMessage}</span>
        </p>
        {siteConfig.topBar.dismissible ? (
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar barra de avisos"
            className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-white/90 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
