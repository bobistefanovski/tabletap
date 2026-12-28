import { HealthStatus } from '@/components/HealthStatus/HealthStatus'
import { SampleMenu } from '@/components/SampleMenu/SampleMenu'

// The home page: http://localhost:3000
export default function HomePage() {
  return (
    <main>
      <h1>TableTap</h1>
      <p>Scan the code on your table, choose your food and order from your phone. No waiting, no paper menus.</p>
      <SampleMenu />
      <HealthStatus />
    </main>
  )
}
