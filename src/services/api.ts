import type { City, MovePhaseResponse, Person, PersonCreatePayload } from "../types/person";
import { normalizeText } from "../utils/formatters";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://api-integration-pipefy.vercel.app"
).replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let data: Record<string, unknown> | null = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    let message = `Erro na requisição (HTTP ${response.status}).`;
    if (data) {
      if (typeof data.detail === "string") {
        message = data.detail;
      } else if (Array.isArray(data.detail) && data.detail.length > 0) {
        const first = data.detail[0] as { msg?: string };
        if (first?.msg) {
          message = first.msg.replace(/^Value error,\s*/i, "");
        }
      }
    }
    throw new ApiError(message, response.status, typeof data?.error === "string" ? data.error : undefined);
  }

  return data as T;
}

export const api = {
  baseUrl: API_BASE_URL,

  async checkHealth(): Promise<boolean> {
    try {
      const res = await request<{ status: string }>("/health");
      return res.status === "ok";
    } catch {
      return false;
    }
  },

  async listCities(): Promise<City[]> {
    const raw = await request<City[]>("/cidades");
    const seen = new Set<string>();
    const unique: City[] = [];
    for (const city of raw) {
      const norm = normalizeText(city.nome);
      if (!norm || norm === "string" || norm.startsWith("cidade...") || seen.has(norm)) {
        continue;
      }
      seen.add(norm);
      unique.push(city);
    }
    return unique.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  },

  listPersons(): Promise<Person[]> {
    return request<Person[]>("/pessoas");
  },

  getPerson(cardId: string): Promise<Person> {
    return request<Person>(`/pessoas/${encodeURIComponent(cardId)}`);
  },

  async findPersonByNameOrId(query: string): Promise<Person | null> {
    const trimmed = query.trim();
    if (!trimmed) return null;

    if (/^\d+$/.test(trimmed)) {
      try {
        return await this.getPerson(trimmed);
      } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
          return null;
        }
        throw err;
      }
    }

    const all = await this.listPersons();
    const target = normalizeText(trimmed);

    const exact = all.find((p) => normalizeText(p.titulo) === target);
    if (exact) return exact;

    const partial = all.find((p) => normalizeText(p.titulo).includes(target));
    return partial ?? null;
  },

  createPerson(payload: PersonCreatePayload): Promise<Person> {
    return request<Person>("/pessoas", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  advancePhase(cardId: string, destino?: string): Promise<MovePhaseResponse> {
    return request<MovePhaseResponse>(`/pessoas/${encodeURIComponent(cardId)}/fase`, {
      method: "PATCH",
      body: destino ? JSON.stringify({ destino }) : undefined,
    });
  },

  deletePerson(cardId: string): Promise<void> {
    return request<void>(`/pessoas/${encodeURIComponent(cardId)}`, {
      method: "DELETE",
    });
  },
};
