const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }))
    throw new Error(err.error || "Request failed")
  }
  return res.json()
}

export const api = {
  // Dashboard
  dashboard: () => request("/api/dashboard"),

  // Leads
  leads: {
    list: (params?: Record<string, string>) =>
      request(`/api/leads${params ? "?" + new URLSearchParams(params) : ""}`),
    get: (id: string) => request(`/api/leads/${id}`),
    create: (data: any) => request("/api/leads", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/leads/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/leads/${id}`, { method: "DELETE" }),
    convert: (id: string) => request(`/api/leads/${id}/convert`, { method: "POST" }),
  },

  // Clients
  clients: {
    list: (params?: Record<string, string>) =>
      request(`/api/clients${params ? "?" + new URLSearchParams(params) : ""}`),
    get: (id: string) => request(`/api/clients/${id}`),
    create: (data: any) => request("/api/clients", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/clients/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/clients/${id}`, { method: "DELETE" }),
  },

  // Developers
  developers: {
    list: (params?: Record<string, string>) =>
      request(`/api/developers${params ? "?" + new URLSearchParams(params) : ""}`),
    get: (id: string) => request(`/api/developers/${id}`),
    create: (data: any) =>
      request("/api/developers", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/developers/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/developers/${id}`, { method: "DELETE" }),
  },

  // Projects
  projects: {
    list: (params?: Record<string, string>) =>
      request(`/api/projects${params ? "?" + new URLSearchParams(params) : ""}`),
    get: (id: string) => request(`/api/projects/${id}`),
    create: (data: any) =>
      request("/api/projects", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/projects/${id}`, { method: "DELETE" }),
  },

  // Payments
  payments: {
    list: (params?: Record<string, string>) =>
      request(`/api/payments${params ? "?" + new URLSearchParams(params) : ""}`),
    create: (data: any) =>
      request("/api/payments", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/payments/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/payments/${id}`, { method: "DELETE" }),
  },

  // Support Periods
  support: {
    list: (params?: Record<string, string>) =>
      request(`/api/support${params ? "?" + new URLSearchParams(params) : ""}`),
    create: (data: any) =>
      request("/api/support", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/support/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/support/${id}`, { method: "DELETE" }),
  },

  // Invoices
  invoices: {
    list: (params?: Record<string, string>) =>
      request(`/api/invoices${params ? "?" + new URLSearchParams(params) : ""}`),
    get: (id: string) => request(`/api/invoices/${id}`),
    create: (data: any) =>
      request("/api/invoices", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request(`/api/invoices/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => request(`/api/invoices/${id}`, { method: "DELETE" }),
  },
}
