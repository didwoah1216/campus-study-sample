const PUBLIC_GET_PATHS = ['/api/studies', '/api/health'];

export function shouldRedirectOn401(method: string, url: string): boolean {
  if (method.toUpperCase() === 'GET') {
    if (PUBLIC_GET_PATHS.some((prefix) => url.startsWith(prefix))) {
      return false;
    }
  }
  return true;
}

export async function apiFetch<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  if (res.status === 401 && shouldRedirectOn401(init.method || 'GET', url)) {
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}
