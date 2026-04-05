# UAX-Eats: Project Structure (Recommended Microservices Layout)

```
uax-eats/
├── services/
│   ├── catalog-service/          # Restaurant & menu catalog
│   │   ├── src/
│   │   │   ├── index.ts          # Express server entry point
│   │   │   ├── routes/
│   │   │   │   ├── restaurants.ts
│   │   │   │   └── menu-items.ts
│   │   │   ├── models/
│   │   │   │   ├── restaurant.ts
│   │   │   │   └── menu-item.ts
│   │   │   ├── controllers/
│   │   │   └── middleware/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── orders-service/           # Order management + tracking
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/
│   │   │   │   ├── orders.ts
│   │   │   │   └── tracking.ts
│   │   │   ├── models/
│   │   │   │   └── order.ts
│   │   │   ├── controllers/
│   │   │   └── middleware/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── notifications-service/    # Real-time notifications via RabbitMQ
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── consumers/
│   │   │   │   └── order-events.ts
│   │   │   ├── producers/
│   │   │   │   └── notification-producer.ts
│   │   │   └── templates/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── api-gateway/              # Reverse proxy + rate limiting
│       ├── nginx.conf
│       ├── Dockerfile
│       └── README.md
│
├── web-client/                   # Next.js frontend (this project)
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── Dockerfile
│   ├── package.json
│   └── next.config.mjs
│
├── infrastructure/               # DevOps configuration
│   ├── dockerfiles/
│   ├── docker-compose.yml
│   ├── .env.example
│   ├── architecture.md
│   ├── project-structure.md
│   └── ui-style-guide.md
│
├── .github/
│   └── workflows/
│       └── ci.yml                # GitHub Actions CI/CD
│
├── docker-compose.yml            # Root docker-compose
├── .env.example
├── .gitignore
└── README.md
```

## Service Responsibilities

| Service | Port | Database | Description |
|---------|------|----------|-------------|
| catalog-service | 3001 | MongoDB | CRUD for restaurants and menu items |
| orders-service | 3002 | MongoDB + Redis | Order lifecycle, status tracking, caching |
| notifications-service | 3003 | RabbitMQ | Consumes order events, sends notifications |
| api-gateway | 80/443 | N/A | Nginx reverse proxy, SSL termination, rate limiting |
| web-client | 3000 | N/A | Next.js 16 frontend |

## Backing Services

| Service | Port | Purpose |
|---------|------|---------|
| MongoDB | 27017 | Primary data store for catalog and orders |
| Redis | 6379 | Session caching, order status pub/sub |
| RabbitMQ | 5672 / 15672 | Async message queue for event-driven notifications |
