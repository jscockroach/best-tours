import type { ApiErrorResponse } from '../types/api'

export class ApiClientError extends Error {
  readonly code: number | undefined
  readonly waitUntil: string | undefined

  constructor(message: string, options?: { code: number | undefined; waitUntil: string | undefined }) {
    super(message)
    this.name = 'ApiClientError'
    this.code = options?.code
    this.waitUntil = options?.waitUntil
  }
}

const parseErrorPayload = async (response: Response): Promise<ApiErrorResponse | null> => {
  try {
    return (await response.json()) as ApiErrorResponse
  } catch {
    return null
  }
}

const toClientError = async (response: Response): Promise<ApiClientError> => {
  const payload = await parseErrorPayload(response)

  return new ApiClientError(payload?.message ?? 'Unexpected API error.', {
    code: payload?.code ?? response.status,
    waitUntil: payload?.waitUntil,
  })
}

export const unwrapResponse = async <T>(request: Promise<Response>): Promise<T> => {
  try {
    const response = await request

    if (!response.ok) {
      throw await toClientError(response)
    }

    return (await response.json()) as T
  } catch (error) {
    if (error instanceof Response) {
      throw await toClientError(error)
    }

    if (error instanceof ApiClientError) {
      throw error
    }

    throw new ApiClientError('Network request failed.')
  }
}