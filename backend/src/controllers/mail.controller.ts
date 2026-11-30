import type { Request, Response } from 'express'
import { sendContactEmail } from '../services/mail.service.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const fieldLimits = { name: 120, email: 254, subject: 180, message: 5000 } as const

export async function createContactMessage(req: Request, res: Response) {
  const { name, email, subject, message } = req.body ?? {}
  const values = { name, email, subject, message }
  const invalid = Object.entries(fieldLimits).filter(([field, max]) => {
    const value = values[field as keyof typeof values]
    return typeof value !== 'string' || !value.trim() || value.trim().length > max
  }).map(([field]) => field)

  if (invalid.length) {
    return res.status(400).json({ error: 'Revisa los campos requeridos y sus longitudes.', fields: invalid })
  }
  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({ error: 'Ingresa un correo electrónico válido.', fields: ['email'] })
  }

  try {
    await sendContactEmail({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    })
    return res.status(200).json({ message: 'Mensaje enviado correctamente.' })
  } catch (error) {
    const messageText = error instanceof Error ? error.message : 'No fue posible enviar el mensaje.'
    return res.status(502).json({ error: messageText })
  }
}
