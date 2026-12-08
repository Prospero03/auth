const Router =require('express')
const userController = require('../controllers/userController')
const router = Router()
const {verifyToken} = require('../middlewares/authMiddleware')

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/cookie', userController.cookie)
router.get('/profile', verifyToken, userController.profile)

module.exports = router