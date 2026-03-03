# Frontend Template — React + Vite + TypeScript

Template padrão para novos projetos frontend da empresa.

## Stack

- **Framework:** React 19 + Vite 6
- **Linguagem:** TypeScript 5
- **Roteamento:** React Router 7
- **HTTP Client:** Axios
- **Testes:** Vitest + Testing Library
- **Linting:** ESLint + Prettier
- **Container:** Docker + Nginx (produção)

## Quick Start

```bash
# 1. Clone e instale
cp .env.example .env
npm install

# 2. Rode em dev
npm run dev

# 3. Acesse http://localhost:5173
```

## Scripts

| Comando              | Descrição                        |
| -------------------- | -------------------------------- |
| `npm run dev`        | Dev server com HMR               |
| `npm run build`      | Build de produção                |
| `npm run preview`    | Preview do build local           |
| `npm test`           | Roda os testes                   |
| `npm run test:watch` | Testes em modo watch             |
| `npm run lint`       | Verifica lint                    |
| `npm run lint:fix`   | Corrige lint automaticamente     |
| `npm run format`     | Formata código com Prettier      |
| `npm run docker:up`  | Sobe container (Nginx + build)   |

## Estrutura

```
src/
├── assets/         # Imagens, fontes, arquivos estáticos
├── components/     # Componentes reutilizáveis
│   └── ui/         # Componentes base (Button, Input, Modal...)
├── hooks/          # Custom hooks
├── pages/          # Páginas / rotas
├── services/       # API clients e integrações
├── styles/         # CSS global e variáveis
├── types/          # TypeScript types/interfaces globais
├── utils/          # Funções utilitárias
├── App.tsx         # Root component + rotas
└── main.tsx        # Entry point
```

## Proxy de API

O Vite já está configurado para fazer proxy de `/api` para `http://localhost:3000`, 
facilitando a integração com o template de backend.
