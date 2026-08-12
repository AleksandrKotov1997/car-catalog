import type { HttpContext } from '@adonisjs/core/http'
import Car from '#models/car'
import { carsIndexValidator } from '#validators/cars_index'
import { carPayloadValidator } from '#validators/car_payload'

export default class CarsController {
  async index({ request }: HttpContext) {
    const {
      page = 1,
      perPage = 25,
      search,
      status,
      sortBy,
      sortOrder = 'asc',
    } = await request.validateUsing(carsIndexValidator)

    const query = Car.query()

    if (search) {
      query.where((searchQuery) => {
        searchQuery.whereILike('make', `%${search}%`).orWhereILike('model', `%${search}%`)
      })
    }

    if (status) {
      query.where('status', status)
    }

    if (sortBy) {
      query.orderBy(sortBy, sortOrder)
    } else {
      query.orderBy('id', 'asc')
    }

    const cars = await query.paginate(page, perPage)

    cars.baseUrl('/cars')
    cars.queryString({
      ...(search ? { search } : {}),
      ...(status ? { status } : {}),
      ...(sortBy ? { sortBy, sortOrder } : {}),
      ...(perPage !== 25 ? { perPage } : {}),
    })

    return cars
  }

  async store({ request }: HttpContext) {
    const payload = await request.validateUsing(carPayloadValidator)

    const car = await Car.create({
      ...payload,
      price: payload.price.toFixed(2),
    })

    return car
  }

  async update({ request, params }: HttpContext) {
    const payload = await request.validateUsing(carPayloadValidator)

    const car = await Car.findOrFail(params.id)

    car.merge({
      ...payload,
      price: payload.price.toFixed(2),
    })

    await car.save()

    return car
  }

  async destroy({ params }: HttpContext) {
    const car = await Car.findOrFail(params.id)

    await car.delete()

    return { success: true }
  }
}
