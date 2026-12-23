import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Hash,
  Heart,
  Loader2,
  LogOut,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";

import { ApiError, api } from "../services/api";
import type { Person } from "../types/person";
import { getInitials, normalizeText, parsePipefyListField } from "../utils/formatters";
import { BrandMark } from "./BrandMark";

interface DashboardViewProps {
  person: Person;
  onPersonUpdated: (updated: Person) => void;
  onLogout: () => void;
  onNotify: (message: string, variant?: "success" | "info" | "error") => void;
}

const STEPS = [
  { key: "caixa de entrada", label: "Caixa de entrada", subtitle: "Cadastro recebido" },
  { key: "fazendo", label: "Fazendo", subtitle: "Ativando acessos e benefícios" },
  { key: "concluido", label: "Concluído", subtitle: "Onboarding finalizado" },
];

export function DashboardView({
  person,
  onPersonUpdated,
  onLogout,
  onNotify,
}: DashboardViewProps) {
  const [advancing, setAdvancing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const currentNorm = normalizeText(person.fase.nome);
  const currentStepIndex = Math.max(
    0,
    STEPS.findIndex((s) => s.key === currentNorm)
  );
  const isFinal = person.fase.fase_final;

  const cities = parsePipefyListField(person.campos.cidade);
  const hobbies = parsePipefyListField(person.campos.hobbies);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      const fresh = await api.getPerson(person.id);
      onPersonUpdated(fresh);
      onNotify("Dados sincronizados com o Pipefy.", "info");
    } catch (err) {
      onNotify(err instanceof ApiError ? err.message : "Erro ao atualizar dados.", "error");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleAdvance() {
    setAdvancing(true);
    try {
      const result = await api.advancePhase(person.id);
      const fresh = await api.getPerson(person.id);
      onPersonUpdated(fresh);
      onNotify(result.mensagem, result.chegou_fase_final ? "success" : "info");
    } catch (err) {
      onNotify(err instanceof ApiError ? err.message : "Erro ao avançar fase.", "error");
    } finally {
      setAdvancing(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await api.deletePerson(person.id);
      onNotify("Cadastro excluído com sucesso do Pipefy.", "info");
      onLogout();
    } catch (err) {
      onNotify(err instanceof ApiError ? err.message : "Erro ao excluir cadastro.", "error");
      setDeleting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <BrandMark size="sm" />
            <span className="font-display text-lg font-bold text-slate-900">WelcomeHub</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Sincronizar</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        {/* Saudação & Status */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-md shadow-blue-600/20">
                {getInitials(person.titulo)}
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
                  Meu Onboarding
                </p>
                <h1 className="text-2xl font-bold text-slate-900">Olá, {person.titulo}!</h1>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Hash className="h-3.5 w-3.5" />
                    Card {person.id}
                  </span>
                  {person.url && (
                    <a
                      href={person.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
                    >
                      Abrir no Pipefy
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                isFinal
                  ? "bg-emerald-100 text-emerald-800"
                  : currentStepIndex === 1
                    ? "bg-amber-100 text-amber-800"
                    : "bg-indigo-100 text-indigo-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isFinal ? "bg-emerald-500" : currentStepIndex === 1 ? "bg-amber-500" : "bg-indigo-500"
                }`}
              />
              {person.fase.nome}
            </span>
          </div>

          {/* Stepper visual das 3 etapas */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {STEPS.map((step, index) => {
              const completed = index < currentStepIndex || (index === currentStepIndex && isFinal);
              const active = index === currentStepIndex && !isFinal;
              return (
                <div
                  key={step.key}
                  className={`rounded-xl border p-4 transition ${
                    completed
                      ? "border-emerald-200 bg-emerald-50/70"
                      : active
                        ? "border-blue-300 bg-blue-50/70 ring-2 ring-blue-500/15"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        completed
                          ? "bg-emerald-600 text-white"
                          : active
                            ? "bg-blue-600 text-white"
                            : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {completed ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Etapa {index + 1}/3
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-slate-900">{step.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{step.subtitle}</p>
                </div>
              );
            })}
          </div>

          {isFinal && (
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              Parabéns! Seu card chegou à fase final (Concluído) e seu onboarding está finalizado.
            </div>
          )}

          {/* Ações */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            {!isFinal ? (
              <button
                type="button"
                onClick={handleAdvance}
                disabled={advancing}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {advancing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Avançando etapa...
                  </>
                ) : (
                  <>
                    Avançar para próxima etapa
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Todas as etapas concluídas
              </span>
            )}

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Excluir cadastro
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5">
                <span className="text-xs font-medium text-rose-700">Confirmar exclusão?</span>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                >
                  {deleting ? "Excluindo..." : "Sim, excluir"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-white"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Dados do Perfil */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Dados do seu perfil</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Informações registradas no card do Pipefy.
          </p>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem
              icon={<MapPin className="h-4 w-4 text-blue-600" />}
              label="Cidade"
              value={cities.join(", ") || "Não informada"}
            />
            <InfoItem
              icon={<ShieldCheck className="h-4 w-4 text-blue-600" />}
              label="CPF"
              value={String(person.campos.cpf || "Não informado")}
            />
            <InfoItem
              icon={<Phone className="h-4 w-4 text-blue-600" />}
              label="Telefone"
              value={String(person.campos.telefone || "Não informado")}
            />
            <InfoItem
              icon={<Calendar className="h-4 w-4 text-blue-600" />}
              label="Data de nascimento"
              value={String(person.campos.data_de_nascimento || "Não informada")}
            />
            <InfoItem
              icon={<User className="h-4 w-4 text-blue-600" />}
              label="Sexo"
              value={String(person.campos.sexo || "Não informado")}
            />
            <InfoItem
              icon={<Calendar className="h-4 w-4 text-blue-600" />}
              label="Data de envio"
              value={String(person.campos.data || "Não registrada")}
            />
          </dl>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Heart className="h-3.5 w-3.5 text-indigo-600" />
              Hobbies &amp; Grupos de Interesse
            </div>
            {hobbies.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {hobbies.map((hobby) => (
                  <span
                    key={hobby}
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-400">Nenhum hobby selecionado.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
