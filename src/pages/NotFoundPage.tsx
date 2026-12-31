import { Link } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Página não encontrada");

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="nums mt-6 text-sm font-extrabold tracking-widest text-brand uppercase">
        Erro 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
        Essa página não está por aqui
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        O endereço pode ter mudado ou o link digitado está incompleto. Você pode voltar à página
        inicial ou navegar direto para nossa curadoria.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-hover"
        >
          Voltar para o início
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/catalogo"
          className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-surface"
        >
          Ver catálogo
        </Link>
      </div>
    </div>
  );
}
