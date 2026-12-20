# Smart Ticket — Interface

Front-end **Angular 19** + Angular Material. Envia o texto do chamado para a API própria (`smart-ticket-api`) e mostra a categoria sugerida.

## Tela

- **Classificar** (`/`): texto do chamado, exemplos prontos, categoria e confiança.

Se a API estiver offline, a tela abre em **modo demonstração**.

## Arquitetura

```
Interface (Angular) --REST POST /api/classify--> API FastAPI
API FastAPI --> pipeline SVM embarcado (`smart_ticket_pipeline.joblib`)
```

## Início rápido

Na pasta `smart-ticket-web` (Node 18+ / 20 recomendado):

```bash
npm install
npm start
```

Ou `start.bat` no Windows. Abre http://127.0.0.1:4200

O `ng serve` faz proxy de `/api` para `http://127.0.0.1:8000`. Suba a API antes.

## Docker Compose

Os dois diretórios devem ficar lado a lado (`smart-ticket-web` e `smart-ticket-api`). Nesta pasta:

```bash
docker compose up --build
```

- Front: http://127.0.0.1:4200
- Swagger da API: http://127.0.0.1:8000/swagger

## Software seguro

O texto do chamado pode trazer nome, telefone, e-mail ou número de conta. A tela trata esse conteúdo como dado sensível.

- O front-end não grava o chamado em `localStorage`, `sessionStorage` nem cookie.
- O texto fica só na memória da página e segue para a API própria em `POST /api/classify`.
- A tela recusa texto com menos de 10 caracteres e limita o campo a 8000.
- Os botões de exemplo usam frases fictícias, sem dado pessoal real.
- Se a API estiver offline, o modo demonstração classifica no próprio navegador e também não persiste o texto.
- A categoria exibida é sugestão de triagem e deve ser revisada pelo atendente.
- Em uso real, o atendente não deve colar documento, senha ou número completo de conta sem anonimizar.

## Estrutura

```
src/app/core/     HttpClient da API, toasts, modelos
src/app/pages/    tela de classificação
```
