# ODIC login app
http://16.171.162.173/
A small full-stack login app with a Spring Boot API and React/Vite frontend.

## Run locally

In one terminal:

```bash
cd backend && mvn spring-boot:run
```

In another terminal:

```bash
cd frontend && npm install && npm run dev
```

Open `http://localhost:5173`. Demo credentials: `demo@odic.com` / `odic123`.

## Run with Docker

```bash
docker compose up --build
```

Open `http://localhost:3000`. The React container serves the built UI and proxies API requests to Spring Boot.
