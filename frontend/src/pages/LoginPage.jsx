import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useToast } from '../hooks/useToast'
import { loginUser, registerUser, saveAuth } from '../services/api'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const [mode, setMode] = useState('login')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { showToast } = useToast()

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      username: formData.get('username'),
      email: formData.get('email'),
      password: formData.get('password'),
    }

    try {
      setLoading(true)
      const auth = mode === 'login'
        ? await loginUser({ username: payload.username, password: payload.password })
        : await registerUser(payload)

      saveAuth(auth)
      setMessage('Авторизация выполнена, токен сохранен.')
      showToast('Добро пожаловать в личный кабинет')
      window.setTimeout(() => navigate('/profile'), 650)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page">
      <div className={styles.auth}>
        <div>
          <p className={styles.kicker}>Личный кабинет</p>
          <h1>{mode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}</h1>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Логин
            <input name="username" placeholder="student" required />
          </label>
          {mode === 'register' && (
            <label>
              Email
              <input name="email" type="email" placeholder="student@example.com" required />
            </label>
          )}
          <label>
            Пароль
            <input name="password" type="password" placeholder="Минимум 6 символов" minLength="6" required />
          </label>
          <Button type="submit" disabled={loading}>
            {loading ? 'Отправка...' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
          </Button>
          <button
            className={styles.switchButton}
            type="button"
            onClick={() => setMode((current) => (current === 'login' ? 'register' : 'login'))}
          >
            {mode === 'login' ? 'Нужна регистрация?' : 'Уже есть аккаунт?'}
          </button>
          {message && <p className={styles.message}>{message}</p>}
        </form>
      </div>
    </section>
  )
}
