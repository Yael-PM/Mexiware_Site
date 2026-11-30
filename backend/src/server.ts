import cors from 'cors'
import express from 'express'
import { validateEnvironment } from './config/env.js'
import mailRoutes from './routes/mail.routes.js'

const env = validateEnvironment()
const app = express()

app.use(cors({ origin: env.frontendUrl }))
app.use(express.json({ limit: '20kb' }))
app.get('/api/health', (_req, res) => res.status(200).json({ status: 'ok' }))
app.use('/api', mailRoutes)
app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }))
app.use((_error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  return res.status(400).json({ error: 'La solicitud no tiene un formato válido.' })
})

app.listen(env.port)
