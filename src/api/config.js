// Centralized API and security configuration
// Use Vite env variables: define in .env as VITE_BASE_URL and VITE_ENCRYPTION_KEY
// Falls back to sensible local defaults for development

export const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:9090/api";
export const ENCRYPTION_KEY =
  import.meta.env.VITE_ENCRYPTION_KEY || "dev-only-weak-secret-change-in-env";