import type { CarsSortBy, CarsSortOrder, CarStatus } from './types'

export const CAR_STATUS_LABELS = {
  available: 'AVAILABLE',
  sold: 'SOLD',
  in_transit: 'IN TRANSIT',
} satisfies Record<CarStatus, string>

export const CAR_STATUS_COLORS = {
  available: 'green',
  sold: 'red',
  in_transit: 'orange',
} satisfies Record<CarStatus, string>

export const CAR_STATUS_OPTIONS = [
  { label: 'AVAILABLE', value: 'available' },
  { label: 'SOLD', value: 'sold' },
  { label: 'IN TRANSIT', value: 'in_transit' },
] satisfies Array<{ label: string; value: CarStatus }>

export const CAR_SORT_OPTIONS = [
  { label: 'Price', value: 'price' },
  { label: 'Year', value: 'year' },
] satisfies Array<{ label: string; value: CarsSortBy }>

export const CAR_SORT_ORDER_OPTIONS = [
  { label: 'Ascending', value: 'asc' },
  { label: 'Descending', value: 'desc' },
] satisfies Array<{ label: string; value: CarsSortOrder }>
