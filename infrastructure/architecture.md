# UAX-Eats: Cloud-Native Architecture

## System Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[Next.js Web Client<br/>:3000]
    end

    subgraph "API Gateway"
        GW[Nginx API Gateway<br/>:80 / :443]
    end

    subgraph "Application Services"
        CAT[Catalog Service<br/>:3001<br/>Node.js + Express]
        ORD[Orders Service<br/>:3002<br/>Node.js + Express]
        NOT[Notifications Service<br/>:3003<br/>Node.js]
    end

    subgraph "Backing Services"
        MDB[(MongoDB<br/>:27017)]
        RDS[(Redis<br/>:6379)]
        RMQ[RabbitMQ<br/>:5672]
    end

    WEB -->|HTTP/REST| GW
    GW -->|/api/catalog/*| CAT
    GW -->|/api/orders/*| ORD
    GW -->|/api/notifications/*| NOT

    CAT -->|Read/Write| MDB
    ORD -->|Read/Write| MDB
    ORD -->|Cache & Pub/Sub| RDS
    ORD -->|Publish Events| RMQ
    NOT -->|Consume Events| RMQ
```

## Data Flow

```mermaid
sequenceDiagram
    participant C as Customer (Browser)
    participant GW as API Gateway
    participant CAT as Catalog Service
    participant ORD as Orders Service
    participant RMQ as RabbitMQ
    participant NOT as Notifications

    C->>GW: GET /api/catalog/restaurants
    GW->>CAT: Forward request
    CAT-->>GW: Restaurant list
    GW-->>C: JSON response

    C->>GW: POST /api/orders
    GW->>ORD: Create order
    ORD->>RMQ: Publish "order.created"
    ORD-->>GW: Order confirmation
    GW-->>C: Order ID + status

    RMQ->>NOT: Consume "order.created"
    NOT-->>C: Push notification / email
```

## 12-Factor App Compliance

### Factor I: Codebase
One codebase per service tracked in version control. Each microservice (catalog, orders, notifications) has its own directory with independent package.json and Dockerfile.

### Factor II: Dependencies
All dependencies explicitly declared in `package.json` files. No implicit system-level dependencies. Docker images use `pnpm install --frozen-lockfile` to ensure reproducible builds.

### Factor III: Config
All configuration is stored in environment variables, never hardcoded. The `.env.example` file documents all required variables. Docker Compose injects env vars at runtime.

### Factor IV: Backing Services
MongoDB, Redis, and RabbitMQ are treated as attached resources accessible via connection URLs from environment variables. They can be swapped (local vs. managed cloud service) without code changes.

### Factor V: Build, Release, Run
Multi-stage Dockerfiles strictly separate the build stage (compile TypeScript) from the run stage (production Node.js image). Each Docker image is immutable after build.

### Factor VI: Processes
All services are stateless processes. Session and cache data is stored in Redis (not in-process memory). The catalog and orders services can be horizontally scaled independently.

### Factor VII: Port Binding
Each service exports its functionality by binding to a port declared via the `PORT` environment variable. The API gateway handles external routing.

### Factor VIII: Concurrency
Services can be scaled out via `docker-compose up --scale catalog-service=3`. The Nginx gateway handles load balancing across replicas.

### Factor IX: Disposability
Containers start fast (Alpine-based images) and shut down gracefully. Health checks ensure readiness before receiving traffic.

### Factor X: Dev/Prod Parity
Docker Compose provides a local environment identical to production. Same backing services, same network topology, same environment variables.

### Factor XI: Logs
All services log to `stdout`/`stderr`. Docker captures these logs and they can be aggregated with tools like Loki, ELK, or CloudWatch.

### Factor XII: Admin Processes
One-off tasks (database migrations, seeding) are run as separate containers using the same codebase: `docker-compose run --rm catalog-service node dist/scripts/seed.js`.

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4 | Server-rendered UI with client interactivity |
| API Gateway | Nginx | Reverse proxy, SSL termination, rate limiting |
| Services | Node.js 20, Express, TypeScript | REST API microservices |
| Database | MongoDB 7 | Document store for restaurants, menus, orders |
| Cache | Redis 7 | Session caching, real-time status pub/sub |
| Queue | RabbitMQ 3 | Async messaging for order events and notifications |
| Containerization | Docker, Docker Compose | Consistent development and deployment |
| CI/CD | GitHub Actions | Automated testing, building, and deployment |
