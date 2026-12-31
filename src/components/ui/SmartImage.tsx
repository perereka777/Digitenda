import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";
import { withBasePath } from "../../utils/assetUrl";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  loading?: "lazy" | "eager";
  sizes?: string;
  fit?: "cover" | "contain";
}

export function SmartImage({
  src,
  alt,
  className = "",
  aspectClassName = "aspect-square",
  loading = "lazy",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  fit = "cover",
}: SmartImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden ${fit === "contain" ? "bg-white photo-surface" : "bg-surface"} ${aspectClassName} ${className}`}
    >
      {status === "loading" ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-surface via-gray-200/70 to-surface"
        />
      ) : null}
      {status === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-muted">
          <ImageOff className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs">Imagem indisponível no momento</span>
        </div>
      ) : (
        <img
          src={withBasePath(src)}
          alt={alt}
          loading={loading}
          decoding="async"
          sizes={sizes}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full ${fit === "contain" ? "object-contain p-3" : "object-cover"} transition-all duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
