import { useMutation } from '@tanstack/react-query'
import { api } from '~/queryClient'

export const useCreateCar = () => {
  return useMutation(api.cars.$post.mutationOptions({}))
}
