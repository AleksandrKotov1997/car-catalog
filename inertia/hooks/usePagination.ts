import { router, usePage } from '@inertiajs/react'

const DEFAULT_PAGE = 1
const DEFAULT_PER_PAGE = 25

export const usePagination = () => {
  const { url } = usePage()

  const searchParams = new URLSearchParams(url.split('?')[1] ?? '')

  const page = Number(searchParams.get('page')) || DEFAULT_PAGE
  const perPage = Number(searchParams.get('perPage')) || DEFAULT_PER_PAGE

  const onPageChange = (nextPage: number, nextPageSize: number) => {
    const nextParams = new URLSearchParams(searchParams)

    nextParams.set('page', String(nextPage))
    nextParams.set('perPage', String(nextPageSize))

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
    page,
    perPage,
    onPageChange,
  }
}
