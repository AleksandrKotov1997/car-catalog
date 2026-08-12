import { Button, Form, message, Modal } from 'antd'
import { useEffect } from 'react'
import { CarFormFields } from './CarFormFields'
import { useUpdateCar } from '../hooks'
import type { CarItem, CarPayload } from '../types'
import { errorHandler, getValidationFieldErrors } from '~/utils/errors'

interface Props {
  open: boolean
  car: CarItem
  onClose: () => void
  onSuccess: () => void
}

export const EditCarModal = ({ open, car, onClose, onSuccess }: Props) => {
  const [form] = Form.useForm<CarPayload>()
  const updateCar = useUpdateCar(car.id)

  useEffect(() => {
    if (!open) return

    form.resetFields()
    form.setFieldsValue({
      make: car.make,
      model: car.model,
      year: car.year,
      price: Number(car.price),
      status: car.status,
    })
  }, [car, form, open])

  const handleFinish = async (values: CarPayload) => {
    try {
      await updateCar.mutateAsync({
        payload: {
          ...values,
          make: values.make.trim(),
          model: values.model.trim(),
        },
      })

      message.success('Car updated')
      form.resetFields()
      onSuccess()
      onClose()
    } catch (error: unknown) {
      const fieldErrors = getValidationFieldErrors(error, values)

      if (fieldErrors) {
        form.setFields(fieldErrors)
        return
      }

      errorHandler('Failed to update car')(error)
    }
  }

  const handleCancel = () => {
    if (updateCar.isPending) return

    form.resetFields()
    onClose()
  }

  return (
    <Modal
      title="Edit car"
      open={open}
      footer={null}
      closable={!updateCar.isPending}
      mask={{
        closable: !updateCar.isPending,
      }}
      keyboard={!updateCar.isPending}
      onCancel={handleCancel}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <CarFormFields disabled={updateCar.isPending} />

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={updateCar.isPending} block>
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}
