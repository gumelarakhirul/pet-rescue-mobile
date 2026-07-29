export const API_URL = 'http://10.0.2.2:8080/api';
//export const API_URL = 'http://10.1.14.35:8080/api';

export async function api(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers }, ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || Object.values(body)[0] || `HTTP ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}

