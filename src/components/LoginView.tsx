import { ArrowRight, Loader2, UserPlus, UserSearch } from "lucide-react";
import { FormEvent, useState } from "react";

import { ApiError, api } from "../services/api";
import type { Person } from "../types/person";
import { BrandMark } from "./BrandMark";

interface LoginViewProps {
  onLoginSuccess: (person: Person) => void;
  onGoToRegister: () => void;
}

export function LoginView({ onLoginSuccess, onGoToRegister }: LoginViewProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) {
      setError("Informe seu nome para continuar.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const person = await api.findPersonByNameOrId(query);
      if (!person) {
        setError("Não encontramos nenhum cadastro com esse nome. Que tal fazer seu primeiro acesso?");
        return;
      }
      onLoginSuccess(person);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Não foi possível conectar ao servidor. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex justify-center">
            <BrandMark size="lg" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">WelcomeHub</h1>
          <p className="mt-2 text-sm text-slate-600">
            Portal de Onboarding &amp; Boas-Vindas
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-200/50">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">Acesse seu onboarding</h2>
            <p className="mt-1 text-sm text-slate-500">
              Digite seu nome cadastrado para acompanhar sua jornada.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-query" className="mb-1.5 block text-sm font-medium text-slate-700">
                Nome
              </label>
              <div className="relative">
                <UserSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-query"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex.: Maria Silva"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 transition outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Buscando seu card...
                </>
              ) : (
                <>
                  Entrar
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium text-slate-400">primeiro acesso?</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={onGoToRegister}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <UserPlus className="h-4 w-4" />
            Fazer cadastro de boas-vindas
          </button>
        </div>
      </div>
    </div>
  );
}
