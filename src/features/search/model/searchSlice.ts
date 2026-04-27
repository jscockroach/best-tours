import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { DestinationOption } from '../../../shared/types/domain'

type SearchState = {
  destination: DestinationOption | null
  query: string
}

const initialState: SearchState = {
  destination: null,
  query: '',
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchQueryChanged(state, action: PayloadAction<string>) {
      state.query = action.payload
    },
    destinationSelected(state, action: PayloadAction<DestinationOption | null>) {
      state.destination = action.payload
    },
    searchReset(state) {
      state.destination = null
      state.query = ''
    },
  },
})

export const {
  destinationSelected,
  searchQueryChanged,
  searchReset,
} = searchSlice.actions

export const searchReducer = searchSlice.reducer