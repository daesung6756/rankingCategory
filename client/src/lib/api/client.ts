type RequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
  method?: RequestMethod
  body?: any
  headers?: Record<string, string>
}

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message)
    this.name = 'APIError'
  }
}

async function apiClient<T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, headers = {} } = options

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  }

  if (body) {
    config.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(`/api${endpoint}`, config)
    
    const data = await response.json()

    if (!response.ok) {
      throw new APIError(
        data.error || 'An error occurred',
        response.status,
        data
      )
    }

    return data
  } catch (error) {
    if (error instanceof APIError) {
      throw error
    }
    
    throw new APIError(
      error instanceof Error ? error.message : 'Network error',
      0
    )
  }
}

export const api = {
  // GET request
  get: <T = any>(endpoint: string, headers?: Record<string, string>) =>
    apiClient<T>(endpoint, { method: 'GET', headers }),

  // POST request
  post: <T = any>(endpoint: string, body?: any, headers?: Record<string, string>) =>
    apiClient<T>(endpoint, { method: 'POST', body, headers }),

  // PUT request
  put: <T = any>(endpoint: string, body?: any, headers?: Record<string, string>) =>
    apiClient<T>(endpoint, { method: 'PUT', body, headers }),

  // PATCH request
  patch: <T = any>(endpoint: string, body?: any, headers?: Record<string, string>) =>
    apiClient<T>(endpoint, { method: 'PATCH', body, headers }),

  // DELETE request
  delete: <T = any>(endpoint: string, headers?: Record<string, string>) =>
    apiClient<T>(endpoint, { method: 'DELETE', headers }),
}

export { APIError }
export type { RequestOptions }
