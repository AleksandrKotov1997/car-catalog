import vine from '@vinejs/vine'
import { CarStatus } from '#enums/car_status'

const currentYear = new Date().getFullYear()

export const carPayloadValidator = vine.compile(
  vine.object({
    make: vine.string().trim().minLength(1),
    model: vine.string().trim().minLength(1),

    year: vine.number().withoutDecimals().min(1900).max(currentYear),

    price: vine.number().min(0),

    status: vine.enum(Object.values(CarStatus)),
  })
)
