// TokenStore keeps the session token in localStorage. subscribe calls the listener after each
// setToken and clearToken, so a component can follow the sign-in state.
export interface TokenStore {
  getToken(): string | null;
  setToken(token: string): void;
  clearToken(): void;
  subscribe(listener: () => void): () => void;
}

export function createTokenStore(key: string): TokenStore {
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());
  return {
    getToken: () => localStorage.getItem(key),
    setToken: (token) => {
      localStorage.setItem(key, token);
      notify();
    },
    clearToken: () => {
      localStorage.removeItem(key);
      notify();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
