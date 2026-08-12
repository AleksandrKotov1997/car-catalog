import { Button, message, Popconfirm } from 'antd'
import { useDeleteCar } from '../hooks'
import type { CarItem } from '../types'
import { errorHandler } from '~/utils/errors'

interface Props {
  car: CarItem
  onSuccess: () => void
}

export const DeleteCarButton = ({ car, onSuccess }: Props) => {
  const deleteCar = useDeleteCar(car.id)

  const handleConfirm = async () => {
    try {
      await deleteCar.mutateAsync({
        payload: undefined,
      })

      message.success('Car deleted')
      onSuccess()
    } catch (error: unknown) {
      errorHandler('Failed to delete car')(error)
    }
  }

  return (
    <Popconfirm
      title="Delete car?"
      description={`Delete ${car.make} ${car.model}?`}
      okText="Delete"
      cancelText="Cancel"
      okButtonProps={{
        danger: true,
        loading: deleteCar.isPending,
      }}
      cancelButtonProps={{
        disabled: deleteCar.isPending,
      }}
      onConfirm={handleConfirm}
    >
      <Button type="link" danger disabled={deleteCar.isPending}>
        Delete
      </Button>
    </Popconfirm>
  )
}
