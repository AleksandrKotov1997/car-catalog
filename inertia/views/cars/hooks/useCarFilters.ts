import { router, usePage } from '@inertiajs/react'
import type { CarFilters, CarsSortBy, CarsSortOrder, CarStatus } from '../types'

export const useCarFilters = () => {
  const { url } = usePage()

  const searchParams = new URLSearchParams(url.split('?')[1] ?? '')

  const search = searchParams.get('search') ?? ''
  const status = (searchParams.get('status') ?? undefined) as CarStatus | undefined
  const sortBy = (searchParams.get('sortBy') ?? undefined) as CarsSortBy | undefined
  const sortOrder = (searchParams.get('sortOrder') ?? undefined) as CarsSortOrder | undefined

  const updateFilters = (nextFilters: CarFilters) => {
    const nextParams = new URLSearchParams(searchParams)

    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, String(value))
      } else {
        nextParams.delete(key)
      }
    })

    nextParams.set('page', '1')

    router.get(
      `/?${nextParams.toString()}`,
      {},
      {
        preserveScroll: true,
        preserveState: true,
        replace: true,
      }
    )
  }

  return {
    search,
    status,
    sortBy,
    sortOrder,
    updateFilters,
  }
}
