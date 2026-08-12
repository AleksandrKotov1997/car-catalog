import { api as generatedApi } from '../.adonisjs/api'
import { createTuyau } from '@tuyau/client'

export const client = createTuyau({
  baseUrl: '/',
  api: generatedApi,
  headers: {
    Accept: 'application/json',
  },
})
