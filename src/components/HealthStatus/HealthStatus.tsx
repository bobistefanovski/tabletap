// 'use client' is needed because this component uses a hook and a click handler, which run in the browser.
'use client'

import { useGetHealthQuery } from '@/store/api'
import styles from './HealthStatus.module.scss'

// An example of the pattern for every feature: component → RTK Query hook → Route Handler.
export function HealthStatus() {
  // RTK Query sends the request when the component appears, and renders it again when the answer arrives.
  const { data, isError, refetch } = useGetHealthQuery()

  if (isError) {
    return (
      <section className={styles.card}>
        <p className={styles.error} role="alert">
          Could not reach the server.
        </p>
        <button type="button" onClick={() => refetch()}>
          Try again
        </button>
      </section>
    )
  }

  if (!data) {
    return <section className={styles.card}>Checking the server…</section>
  }

  return (
    <section className={styles.card}>
      <p className={styles.success}>Server status: {data.status}</p>
      <p className={styles.time}>Checked at {new Date(data.time).toLocaleTimeString()}</p>
    </section>
  )
}
