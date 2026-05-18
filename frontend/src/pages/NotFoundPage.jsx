import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <section className="page">
      <div className={styles.notFound}>
        <h1>404</h1>
        <p>Страница не найдена. Возможно, ссылка устарела или адрес введен с ошибкой.</p>
        <Link to="/">На главную</Link>
      </div>
    </section>
  )
}
