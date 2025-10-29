import express from 'express'
import { adminLogin, login, register, signout, updatePassword } from '../Controllers/authController.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/signout', signout)
router.put('/updatePassword', updatePassword)
router.post('/adminlogin', adminLogin)

export default router