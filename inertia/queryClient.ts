import { QueryClient } from '@tanstack/react-query'
import { createTuyauReactQueryClient } from '@tuyau/react-query'
import { client } from './client'

export const queryClient = new QueryClient()

export const api = createTuyauReactQueryClient({
  client,
  queryClient,
})
