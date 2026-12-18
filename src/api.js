export const API_URL = 'http://10.0.2.2:8080/api';
//export const API_URL = 'http://10.1.14.35:8080/api';

export async function api(path, options = {}) {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) ?? {};
    throw new Error(body.message || Object.values(body)[0] || `HTTP ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}

