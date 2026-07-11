/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  readonly VITE_RAWG_API_KEY: string;
  readonly [key: string]: string | undefined;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}
