import {
  getCountries,
  searchGeo,
} from '../../api/api.js'
import { unwrapResponse } from './client'
import type {
  CountriesMap,
  GeoResponse,
} from '../types/api'

export const toursApi = {
  getCountries: () => unwrapResponse<CountriesMap>(getCountries()),
  searchGeo: (query?: string) => unwrapResponse<GeoResponse>(searchGeo(query)),
}