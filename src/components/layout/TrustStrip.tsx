import { BadgeCheck, ShieldCheck, MessageCircle, RefreshCcw } from "lucide-react";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    title: "Curadoria testada",
    description: "Critérios reais de uso e ficha técnica transparente antes da compra.",
  },
  {
    icon: ShieldCheck,
    title: "Checkout protegido Cartpanda",
    description: "Pagamento processado em ambiente seguro e especializado em checkout.",
  },
  {
    icon: MessageCircle,
    title: "Suporte claro",
    description: "Atendimento direto e sem enrolação para dúvidas de produto e pedido.",
  },
  {
    icon: RefreshCcw,
    title: "Devolução transparente",
    description: "Regras de troca e arrependimento explicadas de forma objetiva.",
  },
];

export function TrustStrip({ compact = false }: { compact?: boolean }) {
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const items = hasCartpanda
    ? TRUST_ITEMS
    : TRUST_ITEMS.map((item, idx) =>
        idx === 1
          ? {
              ...item,
              title: "Compra direta no parceiro",
              description: "Pagamento, nota fiscal, frete e garantia processados na plataforma parceira (Mercado Livre).",
            }
          : item,
      );
  return (
    <section aria-label="Compromissos Digitenda" className="border-y border-line bg-white">
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${compact ? "py-5" : "py-7 sm:py-8"}`}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
