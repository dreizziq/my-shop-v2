import styles from './ProductSkeleton.module.css'

export default function ProductSkeleton({ count = 4 }) {
  return (
    <div className={styles.grid} aria-label="Загрузка товаров">
      {Array.from({ length: count }).map((_, index) => (
        <div className={styles.card} key={index}>
          <div className={styles.image} />
          <div className={styles.line} />
          <div className={styles.lineShort} />
          <div className={styles.footer} />
        </div>
      ))}
    </div>
  )
}
