import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Car from '#models/car'
import { CarFactory } from '#database/factories/car_factory'

const MIN_CARS_COUNT = 5000

export default class extends BaseSeeder {
  async run() {
    const carsCount = await Car.query().count('* as total')
    const existingCarsCount = Number(carsCount[0].$extras.total)
    const carsToCreate = MIN_CARS_COUNT - existingCarsCount

    if (carsToCreate <= 0) {
      return
    }

    await CarFactory.createMany(carsToCreate)
  }
}
