import { Input, Select, Space } from 'antd'
import { useEffect, useState } from 'react'
import { CAR_SORT_OPTIONS, CAR_SORT_ORDER_OPTIONS, CAR_STATUS_OPTIONS } from '../constants'
import type { CarsSortBy, CarsSortOrder, CarStatus } from '../types'

interface Props {
  search: string
  status?: CarStatus
  sortBy?: CarsSortBy
  sortOrder?: CarsSortOrder
  loading: boolean
  onSearchChange: (value?: string) => void
  onStatusChange: (value?: CarStatus) => void
  onSortByChange: (value?: CarsSortBy) => void
  onSortOrderChange: (value?: CarsSortOrder) => void
}

export const CarsFilters = ({
  search,
  status,
  sortBy,
  sortOrder,
  loading,
  onSearchChange,
  onStatusChange,
  onSortByChange,
  onSortOrderChange,
}: Props) => {
  const [searchValue, setSearchValue] = useState(search)

  useEffect(() => {
    setSearchValue(search)
  }, [search])

  return (
    <Space wrap size={[12, 12]}>
      <Input.Search
        value={searchValue}
        placeholder="Search by make or model"
        allowClear
        loading={loading}
        onChange={(event) => setSearchValue(event.target.value)}
        onSearch={(value) => onSearchChange(value.trim() || undefined)}
        style={{ width: 280 }}
      />

      <Select<CarStatus>
        value={status}
        placeholder="Status"
        allowClear
        options={CAR_STATUS_OPTIONS}
        onChange={onStatusChange}
        style={{ width: 150 }}
      />

      <Select<CarsSortBy>
        value={sortBy}
        placeholder="Sort by"
        allowClear
        options={CAR_SORT_OPTIONS}
        onChange={onSortByChange}
        style={{ width: 140 }}
      />
      <Select<CarsSortOrder>
        value={sortOrder}
        placeholder="Order"
        allowClear
        disabled={!sortBy}
        options={CAR_SORT_ORDER_OPTIONS}
        onChange={onSortOrderChange}
        style={{ width: 140 }}
      />
    </Space>
  )
}
