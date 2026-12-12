// The path to open after sign-in lives in sessionStorage, so it survives the redirect to /login and the
// Google popup, but not a new tab. sessionStorage belongs to one origin, so the key needs no app name.
const RETURN_KEY = 'reactkit.returnPath';

export function rememberReturnPath(path: string): void {
  if (path.startsWith('/login')) return;
  sessionStorage.setItem(RETURN_KEY, path);
}

export function takeReturnPath(): string {
  const path = sessionStorage.getItem(RETURN_KEY) ?? '/';
  sessionStorage.removeItem(RETURN_KEY);
  return path;
}
