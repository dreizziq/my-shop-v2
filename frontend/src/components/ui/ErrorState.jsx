import styles from './ErrorState.module.css'

export default function ErrorState({ title = 'Что-то пошло не так', message }) {
  return (
    <section className={styles.error} role="alert">
      <h2>{title}</h2>
      <p>{message}</p>
    </section>
  )
}
