import { useMutation } from '@tanstack/react-query'
import { api } from '~/queryClient'
import type { CarItem } from '../types'

export const useUpdateCar = (id: CarItem['id']) => {
  return useMutation(api.cars({ id }).$put.mutationOptions({}))
}
