export const GENDER_OPTIONS = [
  "Masculino",
  "Feminino",
  "Prefere não responder",
] as const;

export type Gender = (typeof GENDER_OPTIONS)[number];

export const HOBBY_OPTIONS = [
  "Teatro",
  "Música",
  "Cinema",
  "Esportes",
  "Leitura",
  "Viagem",
  "Artes",
] as const;

export type Hobby = (typeof HOBBY_OPTIONS)[number];

export interface City {
  id: string;
  nome: string;
}

export interface Phase {
  id: string;
  nome: string;
  fase_final: boolean;
}

export interface Person {
  id: string;
  titulo: string;
  url: string | null;
  criado_em: string | null;
  fase: Phase;
  campos: Record<string, unknown>;
}

export interface PersonCreatePayload {
  nome: string;
  cidade: string;
  cpf?: string;
  data_de_nascimento?: string;
  telefone?: string;
  sexo?: Gender;
  hobbies?: Hobby[];
}

export interface MovePhaseResponse {
  id: string;
  titulo: string;
  url: string | null;
  fase_anterior: Phase;
  fase_atual: Phase;
  chegou_fase_final: boolean;
  mensagem: string;
}
