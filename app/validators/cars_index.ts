import vine from '@vinejs/vine'
import { CarStatus } from '#enums/car_status'

export const carsIndexValidator = vine.compile(
  vine.object({
    page: vine.number().positive().withoutDecimals().optional(),
    perPage: vine.number().positive().withoutDecimals().max(100).optional(),

    search: vine.string().trim().optional(),

    status: vine.enum(Object.values(CarStatus)).optional(),

    sortBy: vine.enum(['price', 'year']).optional(),
    sortOrder: vine.enum(['asc', 'desc']).optional(),
  })
)
