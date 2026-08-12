import router from '@adonisjs/core/services/router'

const CarsController = () => import('#controllers/cars_controller')

router.on('/').renderInertia('home')

router.get('/cars', [CarsController, 'index'])
router.post('/cars', [CarsController, 'store'])
router.put('/cars/:id', [CarsController, 'update'])
router.delete('/cars/:id', [CarsController, 'destroy'])
