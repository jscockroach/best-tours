import { combineReducers } from '@reduxjs/toolkit'
import { searchReducer } from '../../features/search/model/searchSlice'

export const rootReducer = combineReducers({
  search: searchReducer,
})