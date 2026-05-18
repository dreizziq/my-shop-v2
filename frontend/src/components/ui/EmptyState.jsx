import { Link } from 'react-router-dom'
import styles from './EmptyState.module.css'

export default function EmptyState({ title, message, actionText, actionTo }) {
  return (
    <section className={styles.empty}>
      <div className={styles.icon}>✓</div>
      <h1>{title}</h1>
      <p>{message}</p>
      {actionText && actionTo && <Link to={actionTo}>{actionText}</Link>}
    </section>
  )
}
