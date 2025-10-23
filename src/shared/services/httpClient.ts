export const httpClient = {
  get: async <T>(url: string): Promise<T> => {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },
  post: async <T>(url: string, data: unknown): Promise<T> => {
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },
  put: async <T>(url: string, data: unknown): Promise<T> => {
    const response = await fetch(url, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },
  delete: async <T>(url: string, data?: unknown): Promise<T> => {
    const response = await fetch(url, {
      method: 'DELETE',
      body: data ? JSON.stringify(data) : undefined,
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },
}
