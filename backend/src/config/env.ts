import 'dotenv/config'

const required = ['MAILGUN_API_KEY', 'MAILGUN_DOMAIN', 'MAILGUN_FROM_EMAIL', 'MAILGUN_TO_EMAIL'] as const

export function validateEnvironment() {
  const missing = required.filter((key) => !process.env[key]?.trim())
  if (missing.length) {
    throw new Error(`Faltan variables de entorno requeridas: ${missing.join(', ')}`)
  }

  return {
    port: Number(process.env.PORT) || 4000,
    mailgunApiKey: process.env.MAILGUN_API_KEY!,
    mailgunDomain: process.env.MAILGUN_DOMAIN!,
    mailgunFromEmail: process.env.MAILGUN_FROM_EMAIL!,
    mailgunToEmail: process.env.MAILGUN_TO_EMAIL!,
    mailgunBaseUrl: (process.env.MAILGUN_BASE_URL || 'https://api.mailgun.net').replace(/\/$/, ''),
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  }
}
