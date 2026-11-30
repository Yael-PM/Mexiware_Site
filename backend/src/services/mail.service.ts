import { validateEnvironment } from '../config/env.js'

export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!)
}

export async function sendContactEmail(contact: ContactMessage) {
  const env = validateEnvironment()
  const endpoint = `${env.mailgunBaseUrl}/v3/${encodeURIComponent(env.mailgunDomain)}/messages`
  const safeName = escapeHtml(contact.name)
  const safeEmail = escapeHtml(contact.email)
  const safeSubject = escapeHtml(contact.subject)
  const safeMessage = escapeHtml(contact.message).replace(/\r?\n/g, '<br>')
  const form = new URLSearchParams({
    from: env.mailgunFromEmail,
    to: env.mailgunToEmail,
    'h:Reply-To': contact.email,
    subject: `[Sitio web] ${contact.subject}`,
    text: `Nombre: ${contact.name}\nCorreo: ${contact.email}\n\n${contact.message}`,
    html: `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:32px 16px;background-color:#f3f5f7;font-family:Arial,Helvetica,sans-serif;color:#172033;">
    <table role="presentation" style="width:100%;max-width:620px;margin:0 auto;border-collapse:collapse;background:#ffffff;border:1px solid #e5e9ef;border-radius:12px;overflow:hidden;">
      <tr><td style="padding:24px 32px;background:#102b46;color:#ffffff;">
        <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#b9d5ed;">Mexiware · Sitio web</p>
        <h1 style="margin:0;font-size:22px;line-height:1.3;">Nuevo mensaje de contacto</h1>
      </td></tr>
      <tr><td style="padding:28px 32px 12px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#718096;">Asunto</p>
        <p style="margin:0;font-size:18px;font-weight:bold;line-height:1.5;">${safeSubject}</p>
      </td></tr>
      <tr><td style="padding:12px 32px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:12px 0;border-bottom:1px solid #edf0f4;font-size:13px;color:#718096;width:100px;">Nombre</td><td style="padding:12px 0;border-bottom:1px solid #edf0f4;font-size:14px;font-weight:bold;">${safeName}</td></tr>
          <tr><td style="padding:12px 0;font-size:13px;color:#718096;">Correo</td><td style="padding:12px 0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#1672b8;text-decoration:none;">${safeEmail}</a></td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:12px 32px 32px;">
        <p style="margin:0 0 10px;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#718096;">Mensaje</p>
        <div style="padding:18px;background:#f7f9fb;border:1px solid #edf0f4;border-radius:8px;font-size:15px;line-height:1.7;overflow-wrap:anywhere;">${safeMessage}</div>
      </td></tr>
      <tr><td style="padding:16px 32px;border-top:1px solid #edf0f4;font-size:12px;color:#8792a2;">Este mensaje fue enviado desde el formulario de contacto de Mexiware.</td></tr>
    </table>
  </body>
</html>`,
  })

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`api:${env.mailgunApiKey}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form,
  })

  if (!response.ok) {
    throw new Error(response.status === 401 || response.status === 403
      ? 'Mailgun rechazó las credenciales o el dominio configurado.'
      : 'Mailgun no pudo procesar el correo. Intenta de nuevo más tarde.')
  }

  return response.json() as Promise<{ id: string; message: string }>
}
