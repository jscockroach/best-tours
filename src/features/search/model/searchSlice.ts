import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { DestinationOption, SearchStatus } from '../../../shared/types/domain'
import type { PricesMap } from '../../../shared/types/api'

type SearchState = {
  destination: DestinationOption | null
  query: string
  status: SearchStatus
  errorMessage: string | null
  currentCountryId: string | null
  prices: PricesMap
  cachedPricesByCountry: Record<string, PricesMap>
}

const initialState: SearchState = {
  destination: null,
  query: '',
  status: 'idle',
  errorMessage: null,
  currentCountryId: null,
  prices: {},
  cachedPricesByCountry: {},
}

const clearSearchOutcome = (state: SearchState): void => {
  state.status = 'idle'
  state.errorMessage = null
  state.currentCountryId = null
  state.prices = {}
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchQueryChanged(state, action: PayloadAction<string>) {
      state.query = action.payload
      clearSearchOutcome(state)
    },
    destinationSelected(state, action: PayloadAction<DestinationOption | null>) {
      state.destination = action.payload
      clearSearchOutcome(state)
    },
    searchSubmitted() {
      return
    },
    searchStarted(state, action: PayloadAction<{ countryId: string }>) {
      state.status = 'loading'
      state.errorMessage = null
      state.currentCountryId = action.payload.countryId
      state.prices = {}
    },
    searchSucceeded(state, action: PayloadAction<{ countryId: string; prices: PricesMap }>) {
      const { countryId, prices } = action.payload
      const hasResults = Object.keys(prices).length > 0

      state.status = hasResults ? 'success' : 'empty'
      state.errorMessage = null
      state.currentCountryId = countryId
      state.prices = prices
      state.cachedPricesByCountry[countryId] = prices
    },
    searchHydratedFromCache(state, action: PayloadAction<{ countryId: string; prices: PricesMap }>) {
      const { countryId, prices } = action.payload
      const hasResults = Object.keys(prices).length > 0

      state.status = hasResults ? 'success' : 'empty'
      state.errorMessage = null
      state.currentCountryId = countryId
      state.prices = prices
    },
    searchFailed(state, action: PayloadAction<string>) {
      state.status = 'error'
      state.errorMessage = action.payload
      state.prices = {}
    },
    searchReset(state) {
      state.destination = null
      state.query = ''
      state.status = 'idle'
      state.errorMessage = null
      state.currentCountryId = null
      state.prices = {}
      state.cachedPricesByCountry = {}
    },
  },
})

export const {
  destinationSelected,
  searchFailed,
  searchHydratedFromCache,
  searchQueryChanged,
  searchReset,
  searchStarted,
  searchSubmitted,
  searchSucceeded,
} = searchSlice.actions

export const searchReducer = searchSlice.reducer