export const DEFAULT_MERMAID_SOURCE = `graph TD
  A[User] --> B[Web App]
  B --> C[API Gateway]
  C --> D[Auth Service]
  C --> E[User Service]
  C --> F[LLM Service]
  F --> G[Vector DB]
  F --> H[Cache]
  E --> I[(PostgreSQL)]
  D --> J[(Redis)]`;
