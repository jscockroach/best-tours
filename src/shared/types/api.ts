export type Country = {
  id: string
  name: string
  flag: string
}

export type City = {
  id: number
  name: string
  countryId: string
}

export type Hotel = {
  id: number
  name: string
  img: string
  cityId: number
  cityName: string
  countryId: string
  countryName: string
}

export type HotelDetails = Hotel & {
  description: string
  services: Record<string, string>
}

export type CountriesMap = Record<string, Country>

export type CountryGeoEntity = Country & {
  type: 'country'
}

export type CityGeoEntity = City & {
  type: 'city'
}

export type HotelGeoEntity = Hotel & {
  type: 'hotel'
}

export type GeoEntity = CountryGeoEntity | CityGeoEntity | HotelGeoEntity

export type GeoResponse = Record<string, GeoEntity>

export type PriceOffer = {
  id: string
  amount: number
  currency: string
  startDate: string
  endDate: string
  hotelID?: string
}

export type PricesMap = Record<string, PriceOffer>

export type StartSearchResponse = {
  token: string
  waitUntil: string
}

export type GetSearchPricesResponse = {
  prices: PricesMap
}

export type StopSearchResponse = {
  status: 'cancelled'
  message: string
}

export type ApiErrorResponse = {
  code: number
  error: true
  message: string
  waitUntil?: string
}
