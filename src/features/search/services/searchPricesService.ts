import { ApiClientError } from '../../../shared/api/client'
import { toursApi } from '../../../shared/api/toursApi'
import type { DestinationOption } from '../../../shared/types/domain'
import type { PricesMap } from '../../../shared/types/api'

const MAX_ERROR_RETRIES = 2
const RETRY_DELAY_MS = 500

const sleep = (delayMs: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, delayMs)
  })
}

const delayUntil = async (waitUntil?: string): Promise<void> => {
  if (!waitUntil) {
    return
  }

  const delayMs = Math.max(0, new Date(waitUntil).getTime() - Date.now())

  if (delayMs > 0) {
    await sleep(delayMs)
  }
}

const getCountryId = (destination: DestinationOption | null): string | null => {
  if (!destination) {
    return null
  }

  if (destination.type === 'country') {
    return destination.id
  }

  return destination.countryId
}

const toUiErrorMessage = (error: unknown): string => {
  if (error instanceof ApiClientError) {
    if (error.code === 404) {
      return 'Пошук не знайдено. Спробуйте ще раз.'
    }

    if (error.code === 400) {
      return 'Неможливо виконати пошук за поточним напрямком.'
    }

    return error.message || 'Не вдалося отримати результати пошуку.'
  }

  return 'Сталася мережева помилка. Спробуйте ще раз.'
}

const fetchPricesWithRetry = async (token: string, initialWaitUntil: string): Promise<PricesMap> => {
  let retriesLeft = MAX_ERROR_RETRIES
  let waitUntil = initialWaitUntil

  while (true) {
    await delayUntil(waitUntil)

    try {
      const response = await toursApi.getSearchPrices(token)
      return response.prices
    } catch (error) {
      if (error instanceof ApiClientError && error.code === 425) {
        waitUntil = error.waitUntil ?? waitUntil
        continue
      }

      if (retriesLeft > 0) {
        retriesLeft -= 1
        await sleep(RETRY_DELAY_MS)
        continue
      }

      throw error
    }
  }
}

export const searchPricesService = {
  resolveCountryId(destination: DestinationOption | null): string | null {
    return getCountryId(destination)
  },

  async searchPricesByCountry(countryId: string): Promise<PricesMap> {
    const session = await toursApi.startSearchPrices(countryId)
    return fetchPricesWithRetry(session.token, session.waitUntil)
  },

  toUiErrorMessage(error: unknown): string {
    return toUiErrorMessage(error)
  },
}
