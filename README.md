# QuantFlow

Quantitative trading portfolio tracker.

## Architecture

```
┌─────────┐     ┌──────────┐     ┌────────────┐
│  React   │────▶│ Fastify  │────▶│ TimescaleDB│
│  + Vite  │     │   API    │     │  + Redis   │
└─────────┘     └──────────┘     └────────────┘
     │                │
     │  WebSocket     │ BullMQ
     └────────────────┘
```

## Tech Stack

- **Frontend**: React 18, Vite, Zustand, TanStack Query, Recharts
- **Backend**: Node.js, Fastify, BullMQ, WebSocket
- **Database**: TimescaleDB (PostgreSQL), Redis
- **Monorepo**: Nx, npm workspaces

## Getting Started

```bash
# Install dependencies
npm install

# Start development
npm run serve
```

## Project Structure

```
apps/
├── api/       # Fastify backend
└── web/       # React frontend
packages/
└── shared/    # Shared types
```
