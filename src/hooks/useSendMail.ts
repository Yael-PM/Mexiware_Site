import { useState } from 'react'
import { sendMail, type ContactPayload } from '../services/mailService'

export function useSendMail() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const reset = () => {
    setLoading(false)
    setError(null)
    setSuccess(false)
  }

  const submit = async (payload: ContactPayload) => {
    setLoading(true)
    setError(null)
    setSuccess(false)
    try {
      await sendMail(payload)
      setSuccess(true)
      return true
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo enviar el mensaje.')
      return false
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, success, submit, reset }
}
