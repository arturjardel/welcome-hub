<div align="center">

# WelcomeHub

**Portal web de Onboarding & Boas-Vindas para novos colaboradores,
integrado em tempo real ao Pipefy através da Pipefy Integration API.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

[Acessar ao vivo](https://welcomehub.arturjardel.com.br) •
[Em resumo](#-em-resumo) •
[Fluxo de uso](#-fluxo-de-uso) •
[Integração com a API](#-integração-com-a-api) •
[Como rodar](#-como-rodar)

</div>

---

## 📌 Em resumo

| | |
|---|---|
| **O que é** | Aplicação front-end de caso de uso real (Onboarding de RH) que consome a API REST integrada ao Pipefy |
| **Aplicação ao vivo** | **[https://welcomehub.arturjardel.com.br](https://welcomehub.arturjardel.com.br)** |
| **Back-end (API)** | **[api-integration-pipefy](https://github.com/arturjardel/api-integration-pipefy)** ([Swagger ao vivo](https://api-integration-pipefy.vercel.app/docs)) |
| **Telas** | Login por nome, Cadastro de Boas-Vindas e Painel "Meu Onboarding" com stepper de progresso |
| **Stack** | React 19, TypeScript, Vite 6, Tailwind CSS v4 e Lucide Icons |

---

## 🧭 Fluxo de uso

```mermaid
flowchart LR
    L["Login<br/>(Nome cadastrado)"] -->|Encontrou card| D["Meu Onboarding<br/>(Stepper 3 etapas)"]
    L -->|Primeiro acesso| R["Cadastro de Boas-Vindas<br/>(POST /pessoas)"]
    R --> D
    D -->|Avançar etapa| P["PATCH /pessoas/{id}/fase<br/>(aviso na fase final)"]
    D -->|Excluir cadastro| DEL["DELETE /pessoas/{id}"] --> L
    D -->|Sair| L
```

### Funcionalidades principais

1. **Acesso do Colaborador (`LoginView`):**
   - Busca o card cadastrado pelo **nome** e abre o painel individual, mantendo a sessão em `sessionStorage` até clicar em **Sair**.
2. **Cadastro de Boas-Vindas (`RegisterView`):**
   - Lista de **Cidades** carregada dinamicamente da tabela conectada no Pipefy (`GET /cidades`);
   - Máscaras automáticas de **CPF** e **Telefone** + seleção de **Sexo** e chips clicáveis de **Hobbies / Grupos de Interesse**;
   - Cria o card no Pipefy (`POST /pessoas`) e direciona imediatamente para o painel logado.
3. **Painel "Meu Onboarding" (`DashboardView`):**
   - **Stepper visual de 3 etapas:** `Caixa de entrada` → `Fazendo` → `Concluído`;
   - **Avançar para próxima etapa** (`PATCH /pessoas/{id}/fase`), exibindo banner comemorativo e toast ao atingir a **fase final (`Concluído`)**;
   - **Sincronizar** (`GET /pessoas/{id}`), link direto para o card no Pipefy e **Excluir cadastro** (`DELETE /pessoas/{id}`) com confirmação inline.

---

## 🔗 Integração com a API

Todas as operações passam exclusivamente pela **[Pipefy Integration API](https://api-integration-pipefy.vercel.app/docs)** (sem expor tokens ou queries GraphQL no navegador):

| Ação na interface | Endpoint consumido |
|---|---|
| Carregar cidades no formulário | `GET /cidades` |
| Buscar colaborador no login | `GET /pessoas` |
| Criar cadastro de boas-vindas | `POST /pessoas` |
| Sincronizar dados do card | `GET /pessoas/{card_id}` |
| Avançar etapa do onboarding | `PATCH /pessoas/{card_id}/fase` |
| Excluir cadastro | `DELETE /pessoas/{card_id}` |

---

## 🧱 Estrutura do projeto

```text
src/
├── components/
│   ├── BrandMark.tsx        # Logo geométrico minimalista (W)
│   ├── LoginView.tsx        # Tela inicial de acesso por nome
│   ├── RegisterView.tsx     # Formulário de cadastro de boas-vindas
│   └── DashboardView.tsx    # Painel logado com stepper, perfil e ações
├── services/
│   └── api.ts               # Cliente HTTP tipado consumindo VITE_API_URL
├── types/
│   └── person.ts            # Contratos TypeScript alinhados à API
├── utils/
│   └── formatters.ts        # Máscaras (CPF/telefone), normalização e parser Pipefy
└── App.tsx                  # Navegação de telas, sessão e notificações (toast)
```

---

## 🚀 Como rodar

```bash
git clone https://github.com/arturjardel/welcome-hub.git
cd welcome-hub

cp .env.example .env
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### Variável de ambiente (`.env`)

| Variável | Obrigatória | Descrição |
|---|:-:|---|
| `VITE_API_URL` | ✅ | URL base da API (`https://api-integration-pipefy.vercel.app`) |

### Build de produção

```bash
npm run build
npm run preview
```

---

## 🧰 Tecnologias

| Ferramenta | Uso |
|---|---|
| **React 19** + **TypeScript** | Interface tipada e componentizada |
| **Vite 6** | Bundler rápido e servidor de desenvolvimento |
| **Tailwind CSS v4** | Estilização utilitária e design system responsivo |
| **Lucide React** | Biblioteca de ícones minimalistas |
| **Vercel** | Deploy contínuo com domínio customizado HTTPS |

---

## 🔭 Próximos passos

Evoluções planejadas para levar o **WelcomeHub** a um cenário corporativo completo:

- **Área Administrativa (RH / Pessoas & Cultura):** painel autenticado para a equipe de onboarding visualizar todos os colaboradores, filtrar por etapa/SLA e conduzir as movimentações de fase pelo backoffice.
- **Links de Convite Únicos (`/convite/{token}`):** geração de URLs privadas e temporárias pelo RH para novos colaboradores acessarem o formulário de cadastro — evitando que o formulário fique aberto ao público geral.
- **Jornada Guiada por Etapa (Checklist de Onboarding):** detalhamento interativo das ações esperadas em cada fase (ex.: envio de documentos/anexos na entrada, realização de cursos e treinamentos obrigatórios em *Fazendo* e liberação final em *Concluído*).

