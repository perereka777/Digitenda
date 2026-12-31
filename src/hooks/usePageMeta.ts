import { useEffect } from "react";
import { siteConfig } from "../config/site";

export function usePageMeta(title?: string, description?: string): void {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | ${siteConfig.name}` : siteConfig.seo.defaultTitle;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.content;
    if (meta && description) meta.content = description;

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription) meta.content = previousDescription;
    };
  }, [title, description]);
}
