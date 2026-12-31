import { Link } from "react-router-dom";
import { Mail, Clock, MapPin, ShieldCheck, CreditCard } from "lucide-react";
import { Logo } from "../ui/Logo";
import { siteConfig } from "../../config/site";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

export function Footer() {
  const year = new Date().getFullYear();
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);

  return (
    <footer className="border-t border-gray-800 bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="white" size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-300">
              A <strong className="text-white">DIGITENDA</strong> é uma loja de curadoria prática:
              selecionamos produtos úteis para casa, tecnologia e rotina com especificação honesta
              e checkout transparente.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-gray-200">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                {hasCartpanda ? "Checkout via Cartpanda" : "Compra direta no Mercado Livre"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5">
                <CreditCard className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                Pagamento processado em ambiente seguro
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-widest text-white uppercase">Navegação</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/catalogo" className="transition hover:text-white">Catálogo completo</Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=casa-organizacao" className="transition hover:text-white">Casa & Organização</Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=tech-acessorios" className="transition hover:text-white">Tech & Acessórios</Link>
              </li>
              <li>
                <Link to="/catalogo?categoria=dia-a-dia" className="transition hover:text-white">Dia a Dia</Link>
              </li>
              <li>
                <Link to="/catalogo?ofertas=1" className="transition hover:text-white">Ofertas</Link>
              </li>
              <li>
                <Link to="/favoritos" className="transition hover:text-white">Meus favoritos</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-widest text-white uppercase">Suporte e Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/sobre" className="transition hover:text-white">Sobre a Digitenda</Link>
              </li>
              <li>
                <Link to="/ajuda" className="transition hover:text-white">Central de Ajuda / FAQ</Link>
              </li>
              <li>
                <Link to="/trocas-e-devolucoes" className="transition hover:text-white">Trocas e Devoluções</Link>
              </li>
              <li>
                <Link to="/privacidade" className="transition hover:text-white">Política de Privacidade</Link>
              </li>
              <li>
                <Link to="/termos" className="transition hover:text-white">Termos de Uso</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-widest text-white uppercase">Atendimento</h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                <div>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all transition hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <p className="text-[11px] text-gray-400">Canal de contato (placeholder editável)</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                <span>{siteConfig.contact.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                <span>{siteConfig.contact.cityState}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs leading-relaxed text-amber-100/90">
          <strong>Aviso de pré-lançamento:</strong> {siteConfig.legalReviewNotice}{" "}
          Telefones, e-mail, razão social e CNPJ exibidos são placeholders editáveis em{" "}
          <code className="text-white">src/config/site.ts</code>. Itens com selo &quot;Parceiro&quot; são
          vendidos e entregues pelo marketplace indicado{hasCartpanda ? ", não pela Cartpanda" : ""}.
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>
            © {year} DIGITENDA · {siteConfig.domain} · Todos os direitos reservados (texto-base).
          </p>
          <p>Curadoria independente · CNPJ e razão social a preencher antes do lançamento.</p>
        </div>
      </div>
    </footer>
  );
}
