import type { InferResponseType } from '@tuyau/client'
import type { InferRequestType } from '@tuyau/react-query'
import type { client } from '~/client'
import type { api } from '~/queryClient'

type CarsResponse = InferResponseType<typeof client.cars.$get>

export type CarItem = CarsResponse['data'][number]

export type CarsQueryParams = InferRequestType<typeof api.cars.$get>
export type CarPayload = InferRequestType<typeof api.cars.$post>

export type CarStatus = NonNullable<CarsQueryParams['status']>
export type CarsSortBy = NonNullable<CarsQueryParams['sortBy']>
export type CarsSortOrder = NonNullable<CarsQueryParams['sortOrder']>

export type CarFilters = {
  search?: CarsQueryParams['search']
  status?: CarStatus
  sortBy?: CarsSortBy
  sortOrder?: CarsSortOrder
}
