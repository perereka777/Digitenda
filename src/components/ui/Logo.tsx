import { siteConfig } from "../../config/site";
import { withBasePath } from "../../utils/assetUrl";

export type LogoTone = "graphite" | "white" | "brand";

interface LogoProps {
  tone?: LogoTone;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  /** URL de SVG/imagem customizado (upload ou public/). Sobrepõe o padrão quando informado. */
  customSvgUrl?: string | null;
  /** SVG inline cru (opcional). Quando fornecido, tem prioridade máxima. */
  customSvgMarkup?: string | null;
  /** Mantém as cores originais do arquivo customizado em vez de aplicar filtro monocromático. */
  preserveCustomColors?: boolean;
  /** Quando true, a imagem já inclui o nome da marca (lockup completo) e o wordmark textual é ocultado. */
  fullLockup?: boolean;
  className?: string;
  linked?: boolean;
  onClick?: () => void;
}

function GeometricDMark({ tone, className }: { tone: LogoTone; className: string }) {
  const fill = tone === "white" ? "#FFFFFF" : tone === "brand" ? "#1D4ED8" : "#111827";
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill={fill}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.5 4h10.8C30.98 4 37 10.27 37 20s-6.02 16-16.7 16H9.5A3.5 3.5 0 0 1 6 32.5v-25A3.5 3.5 0 0 1 9.5 4Zm4.5 7v18h6.3c4.91 0 8.7-3.73 8.7-9s-3.79-9-8.7-9H14Z"
      />
    </svg>
  );
}

export function LogoMark({
  tone = "graphite",
  customSvgUrl,
  customSvgMarkup,
  preserveCustomColors,
  className = "h-9 w-9",
}: {
  tone?: LogoTone;
  customSvgUrl?: string | null;
  customSvgMarkup?: string | null;
  preserveCustomColors?: boolean;
  className?: string;
}) {
  const inlineSvg = customSvgMarkup ?? siteConfig.brand.customSvgMarkup;
  const imageUrl = customSvgUrl !== undefined ? customSvgUrl : siteConfig.brand.logoSvgUrl;
  const preserve =
    preserveCustomColors ?? (imageUrl ? Boolean(siteConfig.brand.preserveLogoColors) : false);

  if (inlineSvg) {
    const shouldPreserveInline = preserveCustomColors ?? false;
    const colorClass = shouldPreserveInline
      ? ""
      : tone === "white"
        ? "text-white [&_*]:fill-current"
        : tone === "brand"
          ? "text-brand [&_*]:fill-current"
          : "text-ink [&_*]:fill-current";
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center ${className} ${colorClass} [&_svg]:h-full [&_svg]:w-full`}
        dangerouslySetInnerHTML={{ __html: inlineSvg }}
      />
    );
  }

  if (imageUrl) {
    // Em fundo escuro (tone white), forçamos versão clara para garantir contraste.
    const filterClass =
      tone === "white"
        ? "brightness-0 invert"
        : preserve
          ? ""
          : tone === "graphite"
            ? "grayscale brightness-0"
            : "grayscale brightness-0 invert-[15%] sepia-[85%] saturate-[2200%] hue-rotate-[218deg]";
    return (
      <img
        src={withBasePath(imageUrl)}
        alt=""
        aria-hidden="true"
        className={`${className} object-contain ${filterClass}`}
        loading="eager"
        decoding="async"
      />
    );
  }

  return <GeometricDMark tone={tone} className={className} />;
}

export function Logo({
  tone = "graphite",
  size = "md",
  showWordmark = true,
  customSvgUrl,
  customSvgMarkup,
  preserveCustomColors,
  fullLockup,
  className = "",
  linked = false,
  onClick,
}: LogoProps) {
  const imageUrl = customSvgUrl !== undefined ? customSvgUrl : siteConfig.brand.logoSvgUrl;
  const isFullLockup = fullLockup ?? (imageUrl ? Boolean(siteConfig.brand.logoIsFullLockup) : false);
  const markSize = isFullLockup
    ? size === "sm"
      ? "h-11 w-auto max-w-[210px]"
      : size === "lg"
        ? "h-20 w-auto max-w-[380px]"
        : "h-12 w-auto max-w-[210px] sm:h-16 sm:max-w-[270px]"
    : size === "sm"
      ? "h-7 w-7"
      : size === "lg"
        ? "h-11 w-11"
        : "h-9 w-9";
  const textSize = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl";
  const textColor =
    tone === "white" ? "text-white" : tone === "brand" ? "text-brand" : "text-ink";
  const shouldShowWordmark = showWordmark && !isFullLockup;

  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        tone={tone}
        customSvgUrl={customSvgUrl}
        customSvgMarkup={customSvgMarkup}
        preserveCustomColors={preserveCustomColors}
        className={markSize}
      />
      {shouldShowWordmark ? (
        <span
          className={`font-extrabold tracking-[0.2em] uppercase leading-none ${textSize} ${textColor}`}
        >
          {siteConfig.brand.wordmark}
        </span>
      ) : null}
    </span>
  );

  if (linked) {
    return (
      <a
        href={withBasePath("/")}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label="DIGITENDA — Página inicial"
        className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {content}
      </a>
    );
  }

  return content;
}
