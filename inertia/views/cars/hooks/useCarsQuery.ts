import { useQuery } from '@tanstack/react-query'
import { api } from '~/queryClient'
import type { CarsQueryParams } from '../types'

export const useCarsQuery = (params: CarsQueryParams) => {
  return useQuery({
    ...api.cars.$get.queryOptions({
      payload: params,
    }),
    retry: 1,
  })
}
