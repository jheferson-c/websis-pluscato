const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export const getSession = () => JSON.parse(localStorage.getItem("websisSession") || "null");
export const clearSession = () => localStorage.removeItem("websisSession");

export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "No se pudo completar la operación.");
  return data;
}
