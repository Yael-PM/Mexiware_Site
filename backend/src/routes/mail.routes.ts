import { Router } from 'express'
import { createContactMessage } from '../controllers/mail.controller.js'

const mailRoutes = Router()
mailRoutes.post('/contact', createContactMessage)

export default mailRoutes
