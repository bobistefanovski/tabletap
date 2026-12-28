import { HealthStatus } from '@/components/HealthStatus/HealthStatus'
import { SampleMenu } from '@/components/SampleMenu/SampleMenu'

// The home page: http://localhost:3000
export default function HomePage() {
  return (
    <main>
      <h1>TableTap</h1>
      <p>Explore our menu and enjoy a simple, convenient ordering experience.</p>
      <SampleMenu />
      <HealthStatus />
    </main>
  )
}
