import type { SagaIterator } from 'redux-saga'
import { all, fork } from 'redux-saga/effects'
import { watchSearchFlow } from '../../features/search/model/searchSaga'

export function* rootSaga(): SagaIterator {
  yield all([
    fork(watchSearchFlow),
  ])
}