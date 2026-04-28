import type { GeoEntity } from './api'

export type DestinationOption = GeoEntity

export type SearchStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error'
