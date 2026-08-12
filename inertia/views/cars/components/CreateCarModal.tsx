import { Button, Form, message, Modal } from 'antd'
import { CarFormFields } from './CarFormFields'
import { useCreateCar } from '../hooks'
import type { CarPayload } from '../types'
import { errorHandler, getValidationFieldErrors } from '~/utils/errors'

interface Props {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export const CreateCarModal = ({ open, onClose, onSuccess }: Props) => {
  const [form] = Form.useForm<CarPayload>()
  const createCar = useCreateCar()

  const handleFinish = async (values: CarPayload) => {
    try {
      await createCar.mutateAsync({
        payload: {
          ...values,
          make: values.make.trim(),
          model: values.model.trim(),
        },
      })

      message.success('Car added')
      form.resetFields()
      onSuccess()
      onClose()
    } catch (error: unknown) {
      const fieldErrors = getValidationFieldErrors(error, values)

      if (fieldErrors) {
        form.setFields(fieldErrors)
        return
      }

      errorHandler('Failed to add car')(error)
    }
  }

  const handleCancel = () => {
    if (createCar.isPending) {
      return
    }

    form.resetFields()
    onClose()
  }

  return (
    <Modal
      title="Add car"
      open={open}
      footer={null}
      closable={!createCar.isPending}
      mask={{
        closable: !createCar.isPending,
      }}
      keyboard={!createCar.isPending}
      onCancel={handleCancel}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <CarFormFields disabled={createCar.isPending} />

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={createCar.isPending} block>
            Add
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}
