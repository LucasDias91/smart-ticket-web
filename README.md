# Smart Ticket — Interface

Front-end **Angular 19** + Angular Material. Envia o texto do chamado para a API própria (`smart-ticket-api`) e mostra a categoria sugerida.

## Tela

- **Classificar** (`/`): texto do chamado, exemplos prontos, categoria e confiança.

Se a API estiver offline, a tela abre em **modo demonstração**.

## Arquitetura

```
Interface (Angular) --REST POST /api/classify--> API FastAPI
API FastAPI --> classificador embarcado (provisório agora; modelo .joblib depois)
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

## Estrutura

```
src/app/core/     HttpClient da API, toasts, modelos
src/app/pages/    tela de classificação
```
