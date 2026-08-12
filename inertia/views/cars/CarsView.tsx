import { Alert, Button, Flex } from 'antd'
import { useState } from 'react'
import { CarsFilters, CarsTable, CreateCarModal, EditCarModal } from './components'
import { useCarFilters, useCarsQuery } from './hooks'
import type { CarItem } from './types'
import { usePagination } from '~/hooks'
import { getErrorMessage } from '~/utils/errors'

export const CarsView = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedCar, setSelectedCar] = useState<CarItem | null>(null)

  const { page, perPage, onPageChange } = usePagination()
  const { search, status, sortBy, sortOrder, updateFilters } = useCarFilters()

  const {
    data,
    isLoading,
    isError,
    error,
    refetch: refetchCars,
    isFetching,
  } = useCarsQuery({
    page,
    perPage,
    search: search || undefined,
    status,
    sortBy,
    sortOrder,
  })

  const handleDeleteSuccess = () => {
    const currentPageItemCount = data?.data.length ?? 0
    const lastPage = data?.meta.lastPage ?? 1

    if (currentPageItemCount === 1 && page === lastPage && page > 1) {
      onPageChange(page - 1, perPage)
      return
    }

    void refetchCars()
  }

  return (
    <main>
      <Flex vertical gap={16} style={{ padding: 24 }}>
        <div>
          <Button type="primary" onClick={() => setIsCreateModalOpen(true)}>
            Add car
          </Button>
        </div>

        <CarsFilters
          search={search}
          status={status}
          sortBy={sortBy}
          sortOrder={sortOrder}
          loading={isLoading}
          onSearchChange={(value) => updateFilters({ search: value })}
          onStatusChange={(value) => updateFilters({ status: value })}
          onSortByChange={(value) =>
            updateFilters({
              sortBy: value,
              sortOrder: value ? (sortOrder ?? 'asc') : undefined,
            })
          }
          onSortOrderChange={(value) => updateFilters({ sortOrder: value })}
        />

        {isError && (
          <Alert
            type="error"
            showIcon
            message="Failed to load cars"
            description={getErrorMessage(error, 'Check your connection and try again.')}
            action={
              <Button danger size="small" loading={isFetching} onClick={() => void refetchCars()}>
                Retry
              </Button>
            }
          />
        )}

        <CarsTable
          cars={data?.data ?? []}
          loading={isLoading}
          page={page}
          perPage={perPage}
          total={data?.meta.total ?? 0}
          onPageChange={onPageChange}
          onEdit={setSelectedCar}
          onDeleteSuccess={handleDeleteSuccess}
        />

        <CreateCarModal
          open={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={() => void refetchCars()}
        />

        {selectedCar && (
          <EditCarModal
            open
            car={selectedCar}
            onClose={() => setSelectedCar(null)}
            onSuccess={() => void refetchCars()}
          />
        )}
      </Flex>
    </main>
  )
}
