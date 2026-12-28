import type { NextConfig } from 'next'
// Imported only to run the checks in it: with invalid environment variables, the app does not start or build.
import './src/env'

// Next.js settings go here. A new Next.js app has `cacheComponents` turned on. We leave it out, because it does
// not work together with a Redux store around the whole app, and RTK Query already does our caching.
const nextConfig: NextConfig = {}

export default nextConfig
