import { env } from '../config'

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  success: boolean
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

interface RequestOptions {
  method?: HttpMethod
  headers?: Record<string, string>
  body?: unknown
  timeout?: number
}

const defaultHeaders = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
}

export const api = async <T = unknown>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<ApiResponse<T>> => {
  const { method = 'GET', headers = {}, body, timeout = 10000 } = options

  const url = `${env.API_BASE_URL}${endpoint}`

  const config: RequestInit = {
    method,
    headers: {
      ...defaultHeaders,
      ...headers,
    },
  }

  if (body && method !== 'GET') {
    config.body = JSON.stringify(body)
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)
  config.signal = controller.signal

  try {
    const response = await fetch(url, config)
    clearTimeout(timeoutId)

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`
      let errorData: unknown

      try {
        errorData = await response.json()
        if (
          typeof errorData === 'object' &&
          errorData !== null &&
          'message' in errorData &&
          typeof errorData.message === 'string'
        ) {
          errorMessage = errorData.message
        }
      } catch (parseError) {
        if (!(parseError instanceof SyntaxError)) {
          throw parseError
        }
      }

      throw new ApiError(errorMessage, response.status, errorData)
    }

    const data = await response.json()
    return data
  } catch (error) {
    clearTimeout(timeoutId)

    if (error instanceof ApiError) {
      throw error
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408)
    }

    throw new ApiError(error instanceof Error ? error.message : 'Network error', 0)
  }
}

export const apiGet = <T = unknown>(endpoint: string, headers?: Record<string, string>) =>
  api<T>(endpoint, { method: 'GET', headers })

export const apiPost = <T = unknown>(
  endpoint: string,
  body?: unknown,
  headers?: Record<string, string>,
) =>
  api<T>(endpoint, { method: 'POST', body, headers })

export const apiPut = <T = unknown>(
  endpoint: string,
  body?: unknown,
  headers?: Record<string, string>,
) =>
  api<T>(endpoint, { method: 'PUT', body, headers })

export const apiDelete = <T = unknown>(endpoint: string, headers?: Record<string, string>) =>
  api<T>(endpoint, { method: 'DELETE', headers })

export const apiPatch = <T = unknown>(
  endpoint: string,
  body?: unknown,
  headers?: Record<string, string>,
) =>
  api<T>(endpoint, { method: 'PATCH', body, headers })
