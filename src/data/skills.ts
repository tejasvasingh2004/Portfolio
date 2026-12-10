export type ClusterId = "languages" | "frontend" | "backend" | "data" | "ai" | "tools";

export const clusters: { id: ClusterId; label: string; blurb: string }[] = [
  { id: "ai", label: "AI / ML", blurb: "Agent graphs, local LLMs, VLM evaluation" },
  { id: "backend", label: "Backend", blurb: "APIs, auth, services" },
  { id: "data", label: "Data", blurb: "Schemas, SQL, storage internals" },
  { id: "frontend", label: "Frontend", blurb: "Interfaces and dashboards" },
  { id: "languages", label: "Languages", blurb: "What I write it in" },
  { id: "tools", label: "Tools & Infra", blurb: "Shipping and plumbing" },
];

export const skills = [
  // Languages
  { id: "c", label: "C", cluster: "languages" },
  { id: "cpp", label: "C++", cluster: "languages" },
  { id: "javascript", label: "JavaScript", cluster: "languages" },
  { id: "typescript", label: "TypeScript", cluster: "languages" },
  { id: "python", label: "Python", cluster: "languages" },
  { id: "java", label: "Java", cluster: "languages" },
  { id: "go", label: "Go", cluster: "languages" },
  { id: "sql", label: "SQL", cluster: "languages" },
  { id: "html-css", label: "HTML / CSS", cluster: "languages" },
  // Frontend
  { id: "react", label: "React", cluster: "frontend" },
  { id: "nextjs", label: "Next.js", cluster: "frontend" },
  { id: "tailwind", label: "Tailwind CSS", cluster: "frontend" },
  { id: "vite", label: "Vite", cluster: "frontend" },
  { id: "threejs", label: "Three.js", cluster: "frontend" },
  { id: "tanstack-query", label: "TanStack Query", cluster: "frontend" },
  { id: "zustand", label: "Zustand", cluster: "frontend" },
  { id: "monaco", label: "Monaco Editor", cluster: "frontend" },
  // Backend
  { id: "nodejs", label: "Node.js", cluster: "backend" },
  { id: "express", label: "Express", cluster: "backend" },
  { id: "fastify", label: "Fastify", cluster: "backend" },
  { id: "fastapi", label: "FastAPI", cluster: "backend" },
  { id: "spring-boot", label: "Spring Boot", cluster: "backend" },
  { id: "rest", label: "REST APIs", cluster: "backend" },
  { id: "sse", label: "SSE / WebSocket", cluster: "backend" },
  { id: "bullmq", label: "BullMQ", cluster: "backend" },
  { id: "webhooks", label: "Webhooks", cluster: "backend" },
  { id: "jwt", label: "JWT / Bcrypt", cluster: "backend" },
  { id: "joi", label: "Joi / Zod", cluster: "backend" },
  // Data
  { id: "postgresql", label: "PostgreSQL", cluster: "data" },
  { id: "redis", label: "Redis", cluster: "data" },
  { id: "knex", label: "Knex.js", cluster: "data" },
  { id: "schema-design", label: "Schema design", cluster: "data" },
  { id: "transactions", label: "Transactions", cluster: "data" },
  { id: "db-internals", label: "DB internals", cluster: "data" },
  // AI
  { id: "langgraph", label: "LangGraph", cluster: "ai" },
  { id: "ollama", label: "Ollama", cluster: "ai" },
  { id: "llm-apis", label: "LLM APIs", cluster: "ai" },
  { id: "multi-agent", label: "Multi-agent", cluster: "ai" },
  { id: "tool-calling", label: "Tool calling", cluster: "ai" },
  { id: "scikit-learn", label: "scikit-learn", cluster: "ai" },
  { id: "vlm", label: "VLMs", cluster: "ai" },
  { id: "ocr-eval", label: "OCR eval", cluster: "ai" },
  // Tools
  { id: "git", label: "Git / GitHub", cluster: "tools" },
  { id: "docker", label: "Docker", cluster: "tools" },
  { id: "gvisor", label: "gVisor", cluster: "tools" },
  { id: "k6", label: "k6", cluster: "tools" },
  { id: "github-actions", label: "GitHub Actions", cluster: "tools" },
  { id: "aws-sns", label: "AWS SNS", cluster: "tools" },
  { id: "opentelemetry", label: "OpenTelemetry", cluster: "tools" },
  { id: "playwright", label: "Playwright", cluster: "tools" },
  { id: "openapi", label: "Swagger / OpenAPI", cluster: "tools" },
  { id: "commander", label: "Commander.js", cluster: "tools" },
] as const satisfies readonly { id: string; label: string; cluster: ClusterId }[];

export type SkillId = (typeof skills)[number]["id"];
export type Skill = (typeof skills)[number];

export const skillById = Object.fromEntries(skills.map((s) => [s.id, s])) as Record<SkillId, Skill>;
