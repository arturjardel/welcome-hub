import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

import { ApiError, api } from "../services/api";
import {
  GENDER_OPTIONS,
  HOBBY_OPTIONS,
  type City,
  type Gender,
  type Hobby,
  type Person,
} from "../types/person";
import { maskCpf, maskPhone } from "../utils/formatters";
import { BrandMark } from "./BrandMark";

interface RegisterViewProps {
  onBack: () => void;
  onRegistered: (person: Person) => void;
}

export function RegisterView({ onBack, onRegistered }: RegisterViewProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [loadingCities, setLoadingCities] = useState(true);

  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [telefone, setTelefone] = useState("");
  const [sexo, setSexo] = useState<Gender | "">("");
  const [hobbies, setHobbies] = useState<Hobby[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .listCities()
      .then((list) => {
        setCities(list);
        if (list.length > 0) {
          const fortaleza = list.find((c) => c.nome.toLowerCase() === "fortaleza");
          setCidade(fortaleza ? fortaleza.nome : list[0].nome);
        }
      })
      .catch(() => setError("Não foi possível carregar a lista de cidades do Pipefy."))
      .finally(() => setLoadingCities(false));
  }, []);

  function toggleHobby(hobby: Hobby) {
    setHobbies((prev) =>
      prev.includes(hobby) ? prev.filter((item) => item !== hobby) : [...prev, hobby]
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!nome.trim() || !cidade.trim()) {
      setError("Preencha seu nome completo e selecione sua cidade.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const created = await api.createPerson({
        nome: nome.trim(),
        cidade,
        cpf: cpf.trim() || undefined,
        data_de_nascimento: dataNascimento || undefined,
        telefone: telefone.trim() || undefined,
        sexo: sexo || undefined,
        hobbies: hobbies.length > 0 ? hobbies : undefined,
      });
      onRegistered(created);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Erro ao enviar cadastro. Verifique os dados e tente novamente.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o login
        </button>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-200/50 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <BrandMark size="md" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">Cadastro de Boas-Vindas</h1>
              <p className="text-sm text-slate-500">
                Seus dados iniciam automaticamente seu onboarding no Pipefy.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nome completo <span className="text-rose-500">*</span>
                </label>
                <input
                  id="nome"
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Maria Silva"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label htmlFor="cidade" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Cidade <span className="text-rose-500">*</span>
                </label>
                <select
                  id="cidade"
                  required
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  disabled={loadingCities}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:bg-slate-100"
                >
                  {loadingCities ? (
                    <option value="">Carregando cidades...</option>
                  ) : (
                    cities.map((c) => (
                      <option key={c.id} value={c.nome}>
                        {c.nome}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="cpf" className="mb-1.5 block text-sm font-medium text-slate-700">
                  CPF
                </label>
                <input
                  id="cpf"
                  type="text"
                  inputMode="numeric"
                  value={cpf}
                  onChange={(e) => setCpf(maskCpf(e.target.value))}
                  placeholder="000.000.000-00"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="nascimento"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Data de nascimento
                </label>
                <input
                  id="nascimento"
                  type="date"
                  value={dataNascimento}
                  onChange={(e) => setDataNascimento(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label htmlFor="telefone" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Telefone
                </label>
                <input
                  id="telefone"
                  type="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(maskPhone(e.target.value))}
                  placeholder="(85) 99999-9999"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-700">Sexo</span>
              <div className="grid grid-cols-3 gap-2">
                {GENDER_OPTIONS.map((option) => {
                  const active = sexo === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSexo(active ? "" : option)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                        active
                          ? "border-blue-600 bg-blue-50 text-blue-700 shadow-xs"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Hobbies &amp; Grupos de Interesse
              </span>
              <div className="flex flex-wrap gap-2">
                {HOBBY_OPTIONS.map((hobby) => {
                  const selected = hobbies.includes(hobby);
                  return (
                    <button
                      key={hobby}
                      type="button"
                      onClick={() => toggleHobby(hobby)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        selected
                          ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                      {hobby}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || loadingCities}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Criando seu card no Pipefy...
                </>
              ) : (
                "Concluir cadastro e entrar"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
