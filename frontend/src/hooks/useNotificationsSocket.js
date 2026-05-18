import { useEffect } from 'react'
import { WS_URL, getToken } from '../services/api'
import { useToast } from './useToast'

export function useNotificationsSocket() {
  const { showToast } = useToast()

  useEffect(() => {
    const token = getToken()

    if (!token) return

    const socket = new WebSocket(`${WS_URL}?token=${token}`)

    socket.addEventListener('message', (event) => {
      const payload = JSON.parse(event.data)
      showToast(payload.message, 'info')
    })

    socket.addEventListener('open', () => {
      socket.send(JSON.stringify({ message: 'Токен проверен, WebSocket активен' }))
    })

    return () => {
      socket.close()
    }
  }, [showToast])
}
