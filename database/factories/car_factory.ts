import factory from '@adonisjs/lucid/factories'
import Car from '#models/car'
import { CarStatus } from '#enums/car_status'

const carModels = {
  'Toyota': ['Camry', 'Corolla', 'RAV4'],
  'BMW': ['3 Series', '5 Series', 'X5'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC'],
  'Audi': ['A4', 'A6', 'Q5'],
  'Hyundai': ['Elantra', 'Sonata', 'Tucson'],
  'Kia': ['K5', 'Sportage', 'Sorento'],
} as const

export const CarFactory = factory
  .define(Car, async ({ faker }) => {
    const make = faker.helpers.arrayElement(Object.keys(carModels)) as keyof typeof carModels
    const model = faker.helpers.arrayElement(carModels[make])

    return {
      make,
      model,
      year: faker.number.int({ min: 2000, max: new Date().getFullYear() }),
      price: faker.number.float({ min: 5_000, max: 150_000, fractionDigits: 2 }).toFixed(2),
      status: faker.helpers.arrayElement(Object.values(CarStatus)),
    }
  })
  .build()
