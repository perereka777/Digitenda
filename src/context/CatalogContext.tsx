import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Product } from "../types";
import { listProducts } from "../services/catalogService";
import { categories } from "../data/products";

type CatalogStatus = "loading" | "success" | "error";

interface CatalogContextValue {
  products: Product[];
  categories: typeof categories;
  status: CatalogStatus;
  errorMessage: string | null;
  retry: () => void;
  getBySlug: (slug: string) => Product | undefined;
  getById: (id: string) => Product | undefined;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<CatalogStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [requestNonce, setRequestNonce] = useState(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setStatus((prev) => (prev === "success" ? prev : "loading"));
    setErrorMessage(null);

    listProducts({ signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted || !mountedRef.current) return;
        setProducts(list);
        setStatus("success");
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || !mountedRef.current) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setStatus("error");
        setErrorMessage(
          err instanceof Error ? err.message : "Não foi possível carregar o catálogo.",
        );
      });

    return () => controller.abort();
  }, [requestNonce]);

  const retry = useCallback(() => {
    setRequestNonce((n) => n + 1);
  }, []);

  const getBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug),
    [products],
  );

  const getById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products],
  );

  const value = useMemo<CatalogContextValue>(
    () => ({
      products,
      categories,
      status,
      errorMessage,
      retry,
      getBySlug,
      getById,
    }),
    [products, status, errorMessage, retry, getBySlug, getById],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog deve ser usado dentro de CatalogProvider");
  return ctx;
}
