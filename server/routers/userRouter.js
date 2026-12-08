const Router =require('express')
const userController = require('../controllers/userController')
const router = Router()

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/cookie', userController.cookie)
router.get('/profile', userController.profile)
// TODO добавить middleware - profile

module.exports = router