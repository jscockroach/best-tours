import type { SagaIterator } from 'redux-saga'
import { call, put, select, takeLatest } from 'redux-saga/effects'
import type { RootState } from '../../../app/store/configureStore'
import { searchPricesService } from '../services/searchPricesService'
import {
  searchFailed,
  searchHydratedFromCache,
  searchStarted,
  searchSubmitted,
  searchSucceeded,
} from './searchSlice'

const selectSearchState = (state: RootState) => state.search

function* handleSearchSubmitted(): SagaIterator {
  const searchState: ReturnType<typeof selectSearchState> = yield select(selectSearchState)

  const countryId = searchPricesService.resolveCountryId(searchState.destination)

  if (!countryId) {
    yield put(searchFailed('Оберіть країну або готель, щоб виконати пошук турів.'))
    return
  }

  const cachedPrices = searchState.cachedPricesByCountry[countryId]

  if (cachedPrices) {
    yield put(searchHydratedFromCache({ countryId, prices: cachedPrices }))
    return
  }

  yield put(searchStarted({ countryId }))

  try {
    const prices = yield call(searchPricesService.searchPricesByCountry, countryId)
    yield put(searchSucceeded({ countryId, prices }))
  } catch (error) {
    yield put(searchFailed(searchPricesService.toUiErrorMessage(error)))
  }
}

export function* watchSearchFlow(): SagaIterator {
  yield takeLatest(searchSubmitted.type, handleSearchSubmitted)
}
