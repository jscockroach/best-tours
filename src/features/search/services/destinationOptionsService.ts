import { toursApi } from '../../../shared/api/toursApi'
import type { DestinationOption } from '../../../shared/types/domain'
import type { CountriesMap, GeoEntity } from '../../../shared/types/api'

const toCountryOptions = (countries: CountriesMap): GeoEntity[] => {
  return Object.values(countries).map((country) => ({
    ...country,
    type: 'country' as const,
  }))
}

export const destinationOptionsService = {
  async fetchCountries(): Promise<GeoEntity[]> {
    const countries = await toursApi.getCountries()
    return toCountryOptions(countries)
  },

  async fetchGeo(searchValue: string): Promise<GeoEntity[]> {
    const result = await toursApi.searchGeo(searchValue)
    return Object.values(result)
  },

  resolveOpenStrategy(query: string, destination: DestinationOption | null): {
    mode: 'countries' | 'geo'
    value?: string
  } {
    const typedValue = query.trim()

    if (destination?.type === 'country') {
      return {
        mode: 'countries',
      }
    }

    if (destination) {
      return {
        mode: 'geo',
        value: typedValue.length > 0 ? typedValue : destination.name,
      }
    }

    if (typedValue.length > 0) {
      return {
        mode: 'geo',
        value: typedValue,
      }
    }

    return {
      mode: 'countries',
    }
  },
}
