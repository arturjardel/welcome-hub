import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { DashboardView } from "./components/DashboardView";
import { LoginView } from "./components/LoginView";
import { RegisterView } from "./components/RegisterView";
import { api } from "./services/api";
import type { Person } from "./types/person";

type ViewMode = "login" | "register" | "dashboard";
type ToastVariant = "success" | "info" | "error";

interface ToastState {
  message: string;
  variant: ToastVariant;
}

const SESSION_KEY = "welcomehub_card_id";

export default function App() {
  const [view, setView] = useState<ViewMode>("login");
  const [person, setPerson] = useState<Person | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  function showToast(message: string, variant: ToastVariant = "info") {
    setToast({ message, variant });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const savedId = sessionStorage.getItem(SESSION_KEY);
    if (savedId) {
      api
        .getPerson(savedId)
        .then((loaded) => {
          setPerson(loaded);
          setView("dashboard");
        })
        .catch(() => {
          sessionStorage.removeItem(SESSION_KEY);
        });
    }
  }, []);

  function handleEnter(loaded: Person) {
    sessionStorage.setItem(SESSION_KEY, loaded.id);
    setPerson(loaded);
    setView("dashboard");
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setPerson(null);
    setView("login");
  }

  return (
    <>
      {view === "login" && (
        <LoginView
          onLoginSuccess={handleEnter}
          onGoToRegister={() => setView("register")}
        />
      )}

      {view === "register" && (
        <RegisterView
          onBack={() => setView("login")}
          onRegistered={(created) => {
            showToast("Cadastro criado no Pipefy! Bem-vindo(a) ao WelcomeHub.", "success");
            handleEnter(created);
          }}
        />
      )}

      {view === "dashboard" && person && (
        <DashboardView
          person={person}
          onPersonUpdated={setPerson}
          onLogout={handleLogout}
          onNotify={showToast}
        />
      )}

      {toast && (
        <div className="fixed right-4 bottom-4 z-50 max-w-md">
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
              toast.variant === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : toast.variant === "error"
                  ? "border-rose-200 bg-rose-50 text-rose-900"
                  : "border-blue-200 bg-white text-slate-800"
            }`}
          >
            {toast.variant === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : toast.variant === "error" ? (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </>
  );
}
