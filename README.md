# Link Shortener

Aplicacao full stack para encurtar links, gerenciar URLs cadastradas, contar acessos e exportar os registros em CSV.

O projeto e dividido em duas aplicacoes independentes:

- `server`: API HTTP em Node.js com Fastify, Drizzle ORM, PostgreSQL e upload de CSV para Cloudflare R2.
- `web`: interface em React com Vite, React Query, React Hook Form, Zod e Tailwind CSS.

## Funcionalidades

- Criacao de links encurtados com slug personalizado.
- Validacao de URL original e URL encurtada no frontend e no backend.
- Listagem dos links cadastrados com quantidade de acessos.
- Copia rapida do link encurtado.
- Exclusao de links.
- Redirecionamento automatico para a URL original.
- Incremento da contagem de acessos durante o redirecionamento.
- Exportacao dos links em arquivo CSV hospedado no Cloudflare R2.
- Documentacao interativa da API via Scalar em `/docs`.

## Tecnologias

### Backend

- Node.js
- TypeScript
- Fastify
- Zod
- Drizzle ORM
- PostgreSQL
- Cloudflare R2 / S3 compatible storage
- Swagger OpenAPI
- Scalar API Reference
- tsup
- pnpm

### Frontend

- React
- TypeScript
- Vite
- React Router
- TanStack React Query
- React Hook Form
- Zod
- Axios
- Tailwind CSS
- pnpm

## Estrutura do projeto

```txt
.
|-- server
|   |-- drizzle              # migrations do banco
|   |-- src
|   |   |-- app              # regras de negocio e erros da aplicacao
|   |   |-- infra            # banco, HTTP, storage e configuracoes
|   |   `-- shared           # utilitarios compartilhados
|   |-- Dockerfile
|   |-- docker-compose.yaml
|   `-- package.json
`-- web
    |-- public
    |-- src
    |   |-- api              # clientes HTTP da API
    |   |-- assets           # logos e ilustracoes
    |   |-- components       # componentes de UI
    |   |-- lib              # configuracoes de axios/react-query
    |   `-- pages            # paginas da aplicacao
    `-- package.json
```

## Pre-requisitos

- Node.js compativel com o projeto.
  - O backend possui `.nvmrc` com a versao `26.3.0`.
- pnpm `10.33.0` ou superior.
- PostgreSQL acessivel pela `DATABASE_URL`.
- Bucket Cloudflare R2 configurado para a exportacao de CSV.

## Configuracao

Cada aplicacao possui seu proprio arquivo de ambiente. Copie os exemplos e preencha os valores reais:

```bash
cp server/.env.example server/.env
cp web/.env.example web/.env
```

### Variaveis do backend

Arquivo: `server/.env`

```env
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
DATABASE_URL=postgresql://user:password@localhost:5432/link_shortener
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_ACCESS_KEY_ID=
CLOUDFLARE_SECRET_ACCESS_KEY=
CLOUDFLARE_BUCKET=
CLOUDFLARE_PUBLIC_URL=
```

### Variaveis do frontend

Arquivo: `web/.env`

```env
VITE_API_URL=http://localhost:3001
VITE_FRONTEND_URL=http://localhost:3000
```

`VITE_FRONTEND_URL` e usado para montar o link encurtado exibido na tela, por exemplo `http://localhost:3000/meu-link`.

## Instalacao

Instale as dependencias de cada aplicacao:

```bash
cd server
pnpm install

cd ../web
pnpm install
```

## Banco de dados

Com o `DATABASE_URL` configurado no `server/.env`, execute as migrations:

```bash
cd server
pnpm db:migrate
```

Para gerar uma nova migration apos alterar o schema:

```bash
cd server
pnpm db:generate
```

## Execucao em desenvolvimento

Inicie o backend:

```bash
cd server
pnpm dev
```

Por padrao, a API ficara disponivel em:

- API: `http://localhost:3001`
- Health check: `http://localhost:3001/health`
- OpenAPI JSON: `http://localhost:3001/openapi.json`
- Docs: `http://localhost:3001/docs`

Em outro terminal, inicie o frontend:

```bash
cd web
pnpm dev
```

O Vite exibira a URL local da aplicacao. Use a mesma URL configurada em `FRONTEND_URL` e `VITE_FRONTEND_URL`.

## Scripts disponiveis

### Backend

```bash
pnpm dev          # executa a API em modo watch
pnpm build        # gera o build em dist
pnpm start        # executa o build gerado
pnpm db:generate  # gera migrations do Drizzle
pnpm db:migrate   # aplica migrations no banco
```

### Frontend

```bash
pnpm dev      # executa o Vite em desenvolvimento
pnpm build    # valida TypeScript e gera build de producao
pnpm lint     # executa ESLint
pnpm preview  # serve o build localmente
```

## API

| Metodo | Rota | Descricao |
| --- | --- | --- |
| `GET` | `/health` | Verifica se a API esta online. |
| `GET` | `/links` | Lista todos os links cadastrados. |
| `POST` | `/links` | Cria um novo link encurtado. |
| `GET` | `/links/:shortUrl` | Retorna a URL original de um link encurtado. |
| `PATCH` | `/links/:shortUrl/access` | Incrementa e retorna a contagem de acessos. |
| `DELETE` | `/links/:id` | Remove um link pelo ID. |
| `POST` | `/links/export` | Exporta os links para CSV e retorna a URL do arquivo. |

### Criar link

```http
POST /links
Content-Type: application/json

{
  "originalUrl": "https://example.com",
  "shortUrl": "example"
}
```

Resposta `201`:

```json
{
  "id": "019758d7-c6d1-7d2d-9cb5-9aaf9b0c4a9b"
}
```

Possiveis erros:

- `400`: dados invalidos.
- `409`: ja existe um link com a mesma URL encurtada.

### Listar links

```http
GET /links
```

Resposta `200`:

```json
{
  "links": [
    {
      "id": "019758d7-c6d1-7d2d-9cb5-9aaf9b0c4a9b",
      "originalUrl": "https://example.com",
      "shortUrl": "example",
      "accessCount": 10,
      "createdAt": "2026-06-04T17:30:00.000Z"
    }
  ]
}
```

## Regras de validacao

### URL original

- Deve ser uma URL valida.
- Deve usar protocolo `http` ou `https`.

### URL encurtada

- Deve ter entre 3 e 30 caracteres.
- Pode conter apenas letras, numeros, `_` e `-`.
- Deve ser unica.

## Fluxo de redirecionamento

1. O usuario acessa `/:shortUrl` no frontend.
2. O frontend consulta `GET /links/:shortUrl`.
3. Se o link existir, o frontend chama `PATCH /links/:shortUrl/access`.
4. Apos uma breve tela de redirecionamento, o navegador e enviado para a URL original.
5. Se o link nao existir, a aplicacao redireciona para `/404`.

## Exportacao CSV

A rota `POST /links/export` gera um CSV com os links cadastrados e envia o arquivo para o Cloudflare R2. A resposta contem `reportUrl`, que e usada pelo frontend para iniciar o download.

Colunas exportadas:

- `ID`
- `URL original`
- `URL encurtada`
- `Numero de acessos`
- `Data de criacao`

## Build de producao

Backend:

```bash
cd server
pnpm build
pnpm start
```

Frontend:

```bash
cd web
pnpm build
pnpm preview
```

## Docker

O backend possui `Dockerfile` e `docker-compose.yaml`.

```bash
cd server
docker compose up --build
```

Antes de subir o container, garanta que as variaveis usadas pelo `docker-compose.yaml` estejam disponiveis no ambiente ou no arquivo `.env` do backend.

## Observacoes

- A API libera CORS apenas para a URL definida em `FRONTEND_URL`.
- A documentacao OpenAPI e gerada a partir dos schemas das rotas.
- O frontend usa `VITE_API_URL` como base URL das requisicoes Axios.
- Arquivos `.env` nao devem ser versionados com credenciais reais.
