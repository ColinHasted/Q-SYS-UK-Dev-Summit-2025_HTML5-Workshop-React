/// <reference types="vite/client" />

// Settings from .env.local (see .env.example)
interface ImportMetaEnv {
  readonly VITE_QSYS_HOST?: string;
  readonly VITE_QSYS_API_KEY?: string;
}
