import { Form, Input, InputNumber, Select } from 'antd'
import { CAR_STATUS_OPTIONS } from '../constants'

interface Props {
  disabled: boolean
}

const currentYear = new Date().getFullYear()

export const CarFormFields = ({ disabled }: Props) => {
  return (
    <>
      <Form.Item
        label="Make"
        name="make"
        rules={[{ required: true, whitespace: true, message: 'Enter make' }]}
      >
        <Input autoFocus disabled={disabled} />
      </Form.Item>

      <Form.Item
        label="Model"
        name="model"
        rules={[{ required: true, whitespace: true, message: 'Enter model' }]}
      >
        <Input disabled={disabled} />
      </Form.Item>

      <Form.Item
        label="Year"
        name="year"
        rules={[
          { required: true, message: 'Enter year' },
          {
            type: 'number',
            min: 1900,
            max: currentYear,
            message: `Year must be between 1900 and ${currentYear}`,
          },
        ]}
      >
        <InputNumber precision={0} disabled={disabled} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="Price"
        name="price"
        rules={[
          { required: true, message: 'Enter price' },
          {
            type: 'number',
            min: 0,
            message: 'Price cannot be negative',
          },
        ]}
      >
        <InputNumber disabled={disabled} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="Status"
        name="status"
        rules={[{ required: true, message: 'Select status' }]}
      >
        <Select disabled={disabled} options={CAR_STATUS_OPTIONS} />
      </Form.Item>
    </>
  )
}
