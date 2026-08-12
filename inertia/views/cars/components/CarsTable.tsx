import { Button, Space, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { DeleteCarButton } from './DeleteCarButton'
import type { CarItem, CarStatus } from '../types'
import { CAR_STATUS_COLORS, CAR_STATUS_LABELS } from '../constants'

interface Props {
  cars: CarItem[]
  loading: boolean
  page: number
  perPage: number
  total: number
  onPageChange: (page: number, pageSize: number) => void
  onEdit: (car: CarItem) => void
  onDeleteSuccess: () => void
}

const priceFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const dateFormatter = new Intl.DateTimeFormat('en-US')

const formatPrice = (price: CarItem['price']) => {
  return priceFormatter.format(Number(price))
}

const formatDate = (date: CarItem['createdAt']) => {
  return dateFormatter.format(new Date(date))
}

const getColumns = (
  onEdit: Props['onEdit'],
  onDeleteSuccess: Props['onDeleteSuccess']
): TableColumnsType<CarItem> => [
  {
    title: 'Make',
    dataIndex: 'make',
    key: 'make',
  },
  {
    title: 'Model',
    dataIndex: 'model',
    key: 'model',
  },
  {
    title: 'Year',
    dataIndex: 'year',
    key: 'year',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
    render: (price: CarItem['price']) => formatPrice(price),
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: CarStatus) => {
      return <Tag color={CAR_STATUS_COLORS[status]}>{CAR_STATUS_LABELS[status]}</Tag>
    },
  },
  {
    title: 'Date added',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (date: CarItem['createdAt']) => formatDate(date),
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (_value: unknown, car: CarItem) => (
      <Space size={4}>
        <Button type="link" onClick={() => onEdit(car)}>
          Edit
        </Button>

        <DeleteCarButton car={car} onSuccess={onDeleteSuccess} />
      </Space>
    ),
  },
]

export const CarsTable = ({
  cars,
  loading,
  page,
  perPage,
  total,
  onPageChange,
  onEdit,
  onDeleteSuccess,
}: Props) => {
  return (
    <Table
      rowKey="id"
      dataSource={cars}
      loading={loading}
      columns={getColumns(onEdit, onDeleteSuccess)}
      pagination={{
        current: page,
        pageSize: perPage,
        total,
        onChange: onPageChange,
      }}
    />
  )
}
