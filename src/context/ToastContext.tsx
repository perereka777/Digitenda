import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { CheckCircle2, Info, X } from "lucide-react";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

interface ToastRecord {
  id: number;
  message: string;
  tone: "success" | "info";
  action?: ToastAction;
}

interface ToastContextValue {
  pushToast: (message: string, options?: { tone?: "success" | "info"; action?: ToastAction }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextIdRef = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, options?: { tone?: "success" | "info"; action?: ToastAction }) => {
      const id = nextIdRef.current++;
      setToasts((prev) => [
        ...prev.slice(-2),
        {
          id,
          message,
          tone: options?.tone ?? "success",
          action: options?.action,
        },
      ]);
      setTimeout(() => dismiss(id), 4800);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[80] mx-auto flex w-full max-w-md flex-col items-center gap-2 px-4 sm:bottom-6"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex w-full items-center gap-3 rounded-xl border border-ink/10 bg-ink px-4 py-3 text-sm text-white shadow-lg animate-pop-in"
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            )}
            <p className="flex-1 leading-snug">{toast.message}</p>
            {toast.action ? (
              <button
                type="button"
                onClick={() => {
                  toast.action?.onClick();
                  dismiss(toast.id);
                }}
                className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-blue-300 hover:bg-white/10 hover:text-white"
              >
                {toast.action.label}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Fechar notificação"
              className="shrink-0 rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast deve ser usado dentro de ToastProvider");
  return ctx;
}
