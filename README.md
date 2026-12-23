# WelcomeHub — Portal de Onboarding & Boas-Vindas

Aplicação web em **React + TypeScript + Tailwind CSS** desenvolvida como caso de uso real para consumir a [**API de Integração com o Pipefy**](https://github.com/arturjardel/api-integration-pipefy).

**[Acessar WelcomeHub ao vivo](https://welcomehub.arturjardel.com.br)** •
**[Swagger da API ao vivo](https://api-integration-pipefy.vercel.app/docs)**

Simula um portal de **Onboarding de Colaboradores (Pessoas & Cultura)** onde novos integrantes realizam o cadastro de boas-vindas e acompanham o avanço das etapas sincronizadas em tempo real com o Pipefy.

---

## Funcionalidades

- **Acesso por Nome (`LoginView`):** busca o cadastro do colaborador diretamente na API (`GET /pessoas`) e abre seu painel individual, mantendo a sessão ativa com botão de **Sair**.
- **Cadastro de Boas-Vindas (`RegisterView`):**
  - Dropdown de **Cidades** carregado dinamicamente da tabela conectada no Pipefy (`GET /cidades`);
  - Máscaras automáticas de **CPF** e **Telefone**;
  - Seleção de **Sexo** e chips interativos de **Hobbies / Grupos de Interesse**;
  - Criação do card no Pipefy (`POST /pessoas`) com entrada automática no painel.
- **Meu Onboarding (`DashboardView`):**
  - Stepper visual das **3 etapas** (`Caixa de entrada` → `Fazendo` → `Concluído`);
  - Botão **Avançar para próxima etapa** (`PATCH /pessoas/{id}/fase`), exibindo notificação e banner de conclusão quando o card atinge a **fase final (`Concluído`)**;
  - Botão **Sincronizar** (`GET /pessoas/{id}`) e **Excluir cadastro** (`DELETE /pessoas/{id}`) com confirmação inline;
  - Visualização completa do perfil e link direto para o card no Pipefy.

---

## Stack

- **React 19** + **Vite 6** + **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (ícones) + **Plus Jakarta Sans / Inter**

---

## Como rodar localmente

```bash
git clone https://github.com/arturjardel/welcome-hub.git
cd welcome-hub

cp .env.example .env
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### Variável de ambiente (`.env`)

| Variável | Descrição | Exemplo |
|---|---|---|
| `VITE_API_URL` | URL base da API de integração com o Pipefy | `https://api-integration-pipefy.vercel.app` |

### Build de produção

```bash
npm run build
npm run preview
```
