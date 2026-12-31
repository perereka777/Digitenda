/**
 * Resolve caminhos de arquivos em public/ (imagens, favicon, logo) respeitando
 * o base path do Vite — funciona tanto na raiz (/) quanto em subpasta de
 * GitHub Pages (/nome-do-repositorio/) sem quebrar imagens.
 */
export function resolveAssetPath(path: string | undefined | null, basePath: string): string {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || /^(data|blob):/i.test(path) || path.startsWith("#")) {
    return path;
  }

  const base = basePath.endsWith("/") ? basePath : `${basePath}/`;
  if (!path.startsWith("/")) {
    return `${base}${path}`;
  }
  if (base !== "/" && path.startsWith(base)) {
    return path;
  }
  return `${base}${path.slice(1)}`;
}

export function resolveRouterBasename(basePath: string): string {
  const trimmed = basePath.replace(/\/+$/, "");
  if (trimmed === "") return "/";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function withBasePath(path: string | undefined | null): string {
  return resolveAssetPath(path, import.meta.env.BASE_URL || "/");
}

export const routerBasename: string = resolveRouterBasename(import.meta.env.BASE_URL || "/");
