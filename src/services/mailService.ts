export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
}

type ContactResponse = { message: string; error?: string }

export async function sendMail(payload: ContactPayload): Promise<ContactResponse> {
  const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')
  if (!apiUrl) throw new Error('Falta configurar VITE_API_URL en el archivo .env.')

  let response: Response
  try {
    response = await fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor. Verifica que la API esté iniciada.')
  }

  const result = await response.json().catch(() => ({})) as ContactResponse
  if (!response.ok) throw new Error(result.error || 'No se pudo enviar el mensaje. Intenta de nuevo.')
  return result
}
