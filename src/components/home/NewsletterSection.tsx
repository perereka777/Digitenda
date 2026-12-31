import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2, AlertCircle, ArrowRight, Lock } from "lucide-react";
import { isValidEmail } from "../../utils/validation";
import { siteConfig } from "../../config/site";

type NewsletterState = "idle" | "submitting" | "success" | "error";

const STORAGE_KEY = "digitenda:newsletter:v1";
const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<NewsletterState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!isValidEmail(cleanEmail)) {
      setState("error");
      setMessage("Informe um e-mail válido (ex.: nome@dominio.com.br) para entrar na Lista VIP.");
      return;
    }

    setState("submitting");
    setMessage("");

    try {
      const endpoint = env.VITE_NEWSLETTER_ENDPOINT?.trim();
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: cleanEmail,
            source: "digitenda_lista_vip",
            domain: siteConfig.domain,
          }),
        });
        if (!res.ok) {
          throw new Error(`Falha ao registrar inscrição (HTTP ${res.status}).`);
        }
        setState("success");
        setMessage(
          "Inscrição confirmada na Lista VIP Digitenda! Você receberá as próximas curadorias neste e-mail.",
        );
      } else {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const list: Array<{ email: string; createdAt: string }> = raw ? JSON.parse(raw) : [];
        if (!list.some((entry) => entry.email === cleanEmail)) {
          list.push({ email: cleanEmail, createdAt: new Date().toISOString() });
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-50)));
        setState("success");
        setMessage(
          "Cadastro salvo! A Lista VIP está em modo de pré-lançamento: o envio de e-mails será ativado assim que o canal oficial de newsletter for conectado.",
        );
      }
      setEmail("");
    } catch {
      setState("error");
      setMessage(
        "Não conseguimos concluir sua inscrição agora. Verifique sua conexão e tente novamente em instantes.",
      );
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-blue-100 bg-brand-soft px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-brand uppercase">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Acesso antecipado
              </span>
              <h2
                id="newsletter-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
              >
                {siteConfig.home.newsletterTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {siteConfig.home.newsletterSubtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white p-5 shadow-card sm:p-6">
                <label
                  htmlFor="newsletter-email"
                  className="block text-xs font-bold text-ink"
                >
                  Seu melhor e-mail
                </label>
                <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") {
                        setState("idle");
                        setMessage("");
                      }
                    }}
                    placeholder="voce@exemplo.com.br"
                    autoComplete="email"
                    aria-invalid={state === "error"}
                    aria-describedby="newsletter-feedback newsletter-privacy"
                    className={`h-12 min-w-0 flex-1 rounded-xl border px-3.5 text-sm text-ink placeholder:text-muted focus:outline-none ${
                      state === "error"
                        ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                        : "border-line bg-page focus:border-brand focus:bg-white"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={state === "submitting"}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {state === "submitting" ? "Enviando..." : "Entrar na lista"}
                    {state !== "submitting" ? (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    ) : null}
                  </button>
                </div>

                <div id="newsletter-feedback" aria-live="polite">
                  {message ? (
                    <p
                      role={state === "error" ? "alert" : "status"}
                      data-testid="newsletter-feedback"
                      className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed ${
                        state === "error" ? "text-rose-700" : "text-emerald-700"
                      }`}
                    >
                      {state === "error" ? (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{message}</span>
                    </p>
                  ) : null}
                </div>

                <p
                  id="newsletter-privacy"
                  className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted"
                >
                  <Lock className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  Seus dados são usados apenas para comunicação da Digitenda, com descadastro em 1
                  clique. Leia nossa <Link to="/privacidade" className="underline hover:text-brand">Política de Privacidade</Link>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
