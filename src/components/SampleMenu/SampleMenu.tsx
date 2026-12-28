import { sampleMenu } from '@/data/sampleMenu'
import styles from './SampleMenu.module.scss'

// PLACEHOLDER: shows the invented menu from src/data/sampleMenu.ts. For real data, follow HealthStatus instead.
export function SampleMenu() {
  return (
    <section>
      <h2>Today's menu</h2>
      <p className={styles.note}>Table 7 · Sample menu, not a real restaurant</p>

      {sampleMenu.map(category => (
        <div key={category.name}>
          <h3>{category.name}</h3>
          <ul className={styles.list}>
            {category.dishes.map(dish => (
              <li key={dish.name} className={styles.dish}>
                <div>
                  <strong>{dish.name}</strong>
                  <p className={styles.description}>{dish.description}</p>
                </div>
                <span className={styles.price}>{dish.price} MKD</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
