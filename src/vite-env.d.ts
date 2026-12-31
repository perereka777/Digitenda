/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHECKOUT_BASE_URL?: string;
  readonly VITE_BRAND_LOGO_URL?: string;
  readonly VITE_CATALOG_API_URL?: string;
  readonly VITE_NEWSLETTER_ENDPOINT?: string;
  readonly VITE_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
