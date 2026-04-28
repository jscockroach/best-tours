import { useCallback, useMemo, useRef, useState } from 'react'
import { destinationOptionsService } from '../services/destinationOptionsService'
import type { DestinationOption } from '../../../shared/types/domain'
import type { GeoEntity } from '../../../shared/types/api'

type UseDestinationOptionsParams = {
  query: string
  destination: DestinationOption | null
}

export function useDestinationOptions({ query, destination }: UseDestinationOptionsParams) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [options, setOptions] = useState<GeoEntity[]>([])
  const [error, setError] = useState<string | null>(null)

  const requestSequenceRef = useRef(0)

  const hasOptions = options.length > 0

  const caption = useMemo(() => {
    if (isLoading) {
      return 'Завантаження...'
    }

    if (error) {
      return error
    }

    if (query.trim().length > 0 && !hasOptions) {
      return 'Нічого не знайдено'
    }

    return null
  }, [error, hasOptions, isLoading, query])

  const runRequest = async (
    requestFactory: () => Promise<GeoEntity[]>,
    errorMessage: string,
  ): Promise<void> => {
    setError(null)
    setIsLoading(true)

    const currentRequest = ++requestSequenceRef.current

    try {
      const nextOptions = await requestFactory()

      if (currentRequest !== requestSequenceRef.current) {
        return
      }

      setOptions(nextOptions)
    } catch {
      if (currentRequest !== requestSequenceRef.current) {
        return
      }

      setOptions([])
      setError(errorMessage)
    } finally {
      if (currentRequest === requestSequenceRef.current) {
        setIsLoading(false)
      }
    }
  }

  const openForCurrentInput = async (): Promise<void> => {
    setIsOpen(true)

    const strategy = destinationOptionsService.resolveOpenStrategy(query, destination)

    if (strategy.mode === 'countries') {
      await runRequest(
        () => destinationOptionsService.fetchCountries(),
        'Не вдалося завантажити країни',
      )
      return
    }

    const searchValue = strategy.value ?? ''
    await runRequest(() => destinationOptionsService.fetchGeo(searchValue), 'Не вдалося виконати пошук')
  }

  const loadForInput = async (value: string): Promise<void> => {
    setIsOpen(true)

    const normalizedValue = value.trim()

    if (normalizedValue.length === 0) {
      await runRequest(
        () => destinationOptionsService.fetchCountries(),
        'Не вдалося завантажити країни',
      )
      return
    }

    await runRequest(
      () => destinationOptionsService.fetchGeo(normalizedValue),
      'Не вдалося виконати пошук',
    )
  }

  const close = useCallback((): void => {
    setIsOpen(false)
  }, [])

  return {
    isOpen,
    options,
    caption,
    hasOptions,
    openForCurrentInput,
    loadForInput,
    close,
  }
}
