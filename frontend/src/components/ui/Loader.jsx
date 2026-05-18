import styles from './Loader.module.css'

export default function Loader({ text = 'Загрузка...' }) {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span />
      {text}
    </div>
  )
}
