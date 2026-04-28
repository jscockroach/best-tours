import {
  getSearchPrices,
  getCountries,
  searchGeo,
  startSearchPrices,
  stopSearchPrices,
} from '../../api/api.js'
import { unwrapResponse } from './client'
import type {
  GetSearchPricesResponse,
  CountriesMap,
  GeoResponse,
  StartSearchResponse,
  StopSearchResponse,
} from '../types/api'

export const toursApi = {
  getCountries: () => unwrapResponse<CountriesMap>(getCountries()),
  searchGeo: (query?: string) => unwrapResponse<GeoResponse>(searchGeo(query)),
  startSearchPrices: (countryId: string) =>
    unwrapResponse<StartSearchResponse>(startSearchPrices(countryId)),
  getSearchPrices: (token: string) =>
    unwrapResponse<GetSearchPricesResponse>(getSearchPrices(token)),
  stopSearchPrices: (token: string) =>
    unwrapResponse<StopSearchResponse>(stopSearchPrices(token)),
}