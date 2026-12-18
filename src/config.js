// Where the frontend finds the backend. Set REACT_APP_API_URL when building
// for a hosted backend; locally it falls back to the backend's default port.
export function resolveApiBaseUrl(value) {
  if (!value) return 'http://localhost:8080';
  return value.replace(/\/+$/, '');
}

export const API_BASE_URL = resolveApiBaseUrl(process.env.REACT_APP_API_URL);
