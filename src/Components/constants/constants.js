export const URL = "https://openrouter.ai/api/v1/chat/completions";

// The API key comes from a local, git-ignored .env file — never commit
// a real key to source. Copy .env.example to .env and set
// VITE_OPENROUTER_API_KEY there. Without it the app still loads and
// the editor works; reviewing shows a setup message instead.
//
// Note: any VITE_* variable is embedded in the browser bundle, so
// this is only suitable for local/personal use. A public deployment
// should send requests through a backend proxy that holds the key
// server-side.
export const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY ?? "";

export const HAS_API_KEY = API_KEY.trim().length > 0;
